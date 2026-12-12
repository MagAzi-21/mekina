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

export function getVehicles(): Vehicle[] {
  return readStorage<Vehicle[]>(KEYS.vehicles, VEHICLES);
}

export function saveVehicles(items: Vehicle[]) {
  writeStorage(KEYS.vehicles, items);
}

export function getGallery(): GalleryItem[] {
  return readStorage<GalleryItem[]>(KEYS.gallery, DEFAULT_GALLERY_ITEMS);
}

export function saveGallery(items: GalleryItem[]) {
  writeStorage(KEYS.gallery, items);
}

export function getDeliveries(): BlogPost[] {
  return readStorage<BlogPost[]>(KEYS.deliveries, BLOG_POSTS);
}

export function saveDeliveries(items: BlogPost[]) {
  writeStorage(KEYS.deliveries, items);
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
