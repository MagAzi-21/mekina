import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { BLOG_POSTS, VEHICLES } from './templateData';
import { BlogPost, GalleryItem, Vehicle } from '../types';

export const DEFAULT_GALLERY_ITEMS: GalleryItem[] = [
  { id: 'gal-1', image: '/assets/carousel-2.jpg', label: 'Showroom Arrivals' },
  { id: 'gal-2', image: '/assets/carousel-1.jpg', label: 'Port Clearance' },
  { id: 'gal-3', image: '/assets/about-img.jpg', label: 'Inspected Interiors' },
  { id: 'gal-4', image: '/assets/about-img-1.jpg', label: 'Customs Ready' },
  { id: 'gal-5', image: '/assets/fact-bg.jpg', label: 'Direct Sourcing' },
];

const KEYS = {
  vehicles: 'mekina_vehicles',
  gallery: 'mekina_gallery',
  deliveries: 'mekina_deliveries',
} as const;

const STORE_EVENT = 'mekina-store-updated';

const SUPABASE_URL = (import.meta.env.VITE_SUPABASE_URL as string | undefined)?.replace(/\/$/, '');
const SUPABASE_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

export const isSupabaseConfigured = Boolean(SUPABASE_URL && SUPABASE_KEY);

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeStorage<T>(key: string, value: T) {
  window.localStorage.setItem(key, JSON.stringify(value));
  window.dispatchEvent(new Event(STORE_EVENT));
}

function getSupabaseHeaders(extra?: Record<string, string>): Record<string, string> {
  const headers: Record<string, string> = {
    apikey: SUPABASE_KEY ?? '',
    ...extra,
  };
  if (SUPABASE_KEY && !SUPABASE_KEY.startsWith('sb_publishable_')) {
    headers.Authorization = `Bearer ${SUPABASE_KEY}`;
  }
  return headers;
}

async function upsertSupabaseKey<T>(contentKey: string, data: T): Promise<void> {
  if (!SUPABASE_URL || !SUPABASE_KEY) return;

  const res = await fetch(`${SUPABASE_URL}/rest/v1/site_content?on_conflict=key`, {
    method: 'POST',
    headers: getSupabaseHeaders({
      'Content-Type': 'application/json',
      Prefer: 'resolution=merge-duplicates',
    }),
    body: JSON.stringify([{ key: contentKey, data }]),
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || `Supabase error (${res.status})`);
  }
}

async function fetchAllFromSupabase() {
  if (!SUPABASE_URL || !SUPABASE_KEY) return;

  try {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/site_content?select=key,data`, {
      headers: getSupabaseHeaders(),
    });
    if (!res.ok) return;

    const rows = (await res.json()) as Array<{ key: string; data: unknown }>;
    for (const row of rows) {
      if (row.key === 'vehicles' && Array.isArray(row.data)) {
        writeStorage(KEYS.vehicles, row.data);
      } else if (row.key === 'gallery' && Array.isArray(row.data)) {
        writeStorage(KEYS.gallery, row.data);
      } else if (row.key === 'deliveries' && Array.isArray(row.data)) {
        writeStorage(KEYS.deliveries, row.data);
      }
    }
  } catch {
    // Keep cached/default data if offline
  }
}

export async function uploadMediaFile(file: File): Promise<string> {
  if (SUPABASE_URL && SUPABASE_KEY) {
    const ext = file.name.split('.').pop() || 'jpg';
    const fileName = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;

    const res = await fetch(`${SUPABASE_URL}/storage/v1/object/mekina-images/${fileName}`, {
      method: 'POST',
      headers: getSupabaseHeaders({
        'Content-Type': file.type || 'application/octet-stream',
        'x-upsert': 'true',
      }),
      body: file,
    });

    if (!res.ok) {
      const text = await res.text();
      throw new Error(text || `Image upload failed (${res.status})`);
    }

    return `${SUPABASE_URL}/storage/v1/object/public/mekina-images/${fileName}`;
  }

  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        resolve(reader.result);
      } else {
        reject(new Error('Failed to read image file'));
      }
    };
    reader.onerror = () => reject(new Error('Failed to read image file'));
    reader.readAsDataURL(file);
  });
}

export function getVehicles(): Vehicle[] {
  return readStorage<Vehicle[]>(KEYS.vehicles, VEHICLES);
}

export async function saveVehicles(items: Vehicle[]) {
  writeStorage(KEYS.vehicles, items);
  await upsertSupabaseKey('vehicles', items);
}

export function getGallery(): GalleryItem[] {
  return readStorage<GalleryItem[]>(KEYS.gallery, DEFAULT_GALLERY_ITEMS);
}

export async function saveGallery(items: GalleryItem[]) {
  writeStorage(KEYS.gallery, items);
  await upsertSupabaseKey('gallery', items);
}

export function getDeliveries(): BlogPost[] {
  return readStorage<BlogPost[]>(KEYS.deliveries, BLOG_POSTS);
}

export async function saveDeliveries(items: BlogPost[]) {
  writeStorage(KEYS.deliveries, items);
  await upsertSupabaseKey('deliveries', items);
}

export function useSiteData() {
  const [vehicles, setVehicles] = useState<Vehicle[]>(() => getVehicles());
  const [gallery, setGallery] = useState<GalleryItem[]>(() => getGallery());
  const [deliveries, setDeliveries] = useState<BlogPost[]>(() => getDeliveries());

  useEffect(() => {
    const sync = () => {
      setVehicles(getVehicles());
      setGallery(getGallery());
      setDeliveries(getDeliveries());
    };

    fetchAllFromSupabase();

    window.addEventListener(STORE_EVENT, sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener(STORE_EVENT, sync);
      window.removeEventListener('storage', sync);
    };
  }, []);

  return { vehicles, gallery, deliveries };
}

export function useSecretAdminTrigger() {
  const navigate = useNavigate();
  const clicksRef = useRef(0);
  const timerRef = useRef<number | null>(null);

  return () => {
    clicksRef.current += 1;
    if (timerRef.current) {
      window.clearTimeout(timerRef.current);
    }
    if (clicksRef.current >= 4) {
      clicksRef.current = 0;
      navigate('/admin');
      return;
    }
    timerRef.current = window.setTimeout(() => {
      clicksRef.current = 0;
    }, 1500);
  };
}
