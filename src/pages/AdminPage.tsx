import { ChangeEvent, FormEvent, useState } from 'react';
import { BreadcrumbHeader } from '../components/BreadcrumbHeader';
import {
  DEFAULT_GALLERY_ITEMS,
  isSupabaseConfigured,
  saveDeliveries,
  saveGallery,
  saveVehicles,
  uploadMediaFile,
  useSiteData,
} from '../data/siteStore';
import { BLOG_POSTS, VEHICLES } from '../data/templateData';
import { BlogPost, GalleryItem, Vehicle } from '../types';

type AdminTab = 'vehicles' | 'gallery' | 'deliveries';

const ADMIN_PASSCODE = 'mekina2026';
const SESSION_KEY = 'mekina_admin_unlocked';

const EMPTY_VEHICLE: Omit<Vehicle, 'id'> = {
  name: '',
  image: '/assets/car-1.png',
  rating: 4.8,
  fullStars: 5,
  pricePerDay: '',
  seats: '5 Seat',
  transmissionType: 'AT/MT',
  fuel: 'Petrol',
  year: '2025',
  gearbox: 'AUTO',
  mileage: '0K km',
};

const EMPTY_GALLERY: Omit<GalleryItem, 'id'> = {
  image: '/assets/carousel-1.jpg',
  label: '',
};

const EMPTY_DELIVERY: Omit<BlogPost, 'id'> = {
  title: '',
  date: 'Arrived • Dec 2025',
  author: '',
  avatar: '/assets/testimonial-1.jpg',
  origin: 'Imported from Germany',
  excerpt: '',
  image: '/assets/blog-1.jpg',
  delay: '0.1s',
};

export function AdminPage() {
  const { vehicles, gallery, deliveries } = useSiteData();
  const [isUnlocked, setIsUnlocked] = useState(
    () => typeof window !== 'undefined' && window.sessionStorage.getItem(SESSION_KEY) === '1'
  );
  const [passcode, setPasscode] = useState('');
  const [authError, setAuthError] = useState('');
  const [activeTab, setActiveTab] = useState<AdminTab>('vehicles');
  const [statusMessage, setStatusMessage] = useState('');
  const [isBusy, setIsBusy] = useState(false);

  const [editingVehicleId, setEditingVehicleId] = useState<string | null>(null);
  const [vehicleForm, setVehicleForm] = useState<Omit<Vehicle, 'id'>>(EMPTY_VEHICLE);

  const [editingGalleryId, setEditingGalleryId] = useState<string | null>(null);
  const [galleryForm, setGalleryForm] = useState<Omit<GalleryItem, 'id'>>(EMPTY_GALLERY);

  const [editingDeliveryId, setEditingDeliveryId] = useState<string | null>(null);
  const [deliveryForm, setDeliveryForm] = useState<Omit<BlogPost, 'id'>>(EMPTY_DELIVERY);

  const runSave = async (action: () => Promise<void>, successText: string) => {
    setIsBusy(true);
    setStatusMessage('');
    try {
      await action();
      setStatusMessage(
        isSupabaseConfigured
          ? `${successText} (Synced to Supabase for all users)`
          : `${successText} (Saved locally — add Supabase env vars to sync globally)`
      );
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Save failed';
      setStatusMessage(`Error: ${msg}`);
    } finally {
      setIsBusy(false);
    }
  };

  const handleImageUpload = async (
    e: ChangeEvent<HTMLInputElement>,
    onUrl: (url: string) => void
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setIsBusy(true);
    setStatusMessage('');
    try {
      const url = await uploadMediaFile(file);
      onUrl(url);
      setStatusMessage(
        isSupabaseConfigured ? 'Image uploaded to Supabase Storage.' : 'Image loaded locally.'
      );
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Upload failed';
      setStatusMessage(`Upload error: ${msg}`);
    } finally {
      setIsBusy(false);
    }
  };

  const handleUnlock = (e: FormEvent) => {
    e.preventDefault();
    if (passcode.trim() === ADMIN_PASSCODE) {
      window.sessionStorage.setItem(SESSION_KEY, '1');
      setIsUnlocked(true);
      setAuthError('');
    } else {
      setAuthError('Invalid passcode.');
    }
  };

  const handleLock = () => {
    window.sessionStorage.removeItem(SESSION_KEY);
    setIsUnlocked(false);
    setPasscode('');
  };

  const handleVehicleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const next = editingVehicleId
      ? vehicles.map((item) =>
          item.id === editingVehicleId ? { ...vehicleForm, id: editingVehicleId } : item
        )
      : [...vehicles, { ...vehicleForm, id: `car-${Date.now()}` }];

    await runSave(
      () => saveVehicles(next),
      editingVehicleId ? 'Vehicle updated.' : 'Vehicle added.'
    );
    setEditingVehicleId(null);
    setVehicleForm(EMPTY_VEHICLE);
  };

  const handleEditVehicle = (item: Vehicle) => {
    const { id, ...rest } = item;
    setEditingVehicleId(id);
    setVehicleForm(rest);
  };

  const handleRemoveVehicle = async (id: string) => {
    await runSave(
      () => saveVehicles(vehicles.filter((item) => item.id !== id)),
      'Vehicle removed.'
    );
    if (editingVehicleId === id) {
      setEditingVehicleId(null);
      setVehicleForm(EMPTY_VEHICLE);
    }
  };

  const handleGallerySubmit = async (e: FormEvent) => {
    e.preventDefault();
    const next = editingGalleryId
      ? gallery.map((item) =>
          item.id === editingGalleryId ? { ...galleryForm, id: editingGalleryId } : item
        )
      : [...gallery, { ...galleryForm, id: `gal-${Date.now()}` }];

    await runSave(
      () => saveGallery(next),
      editingGalleryId ? 'Photo updated.' : 'Photo added.'
    );
    setEditingGalleryId(null);
    setGalleryForm(EMPTY_GALLERY);
  };

  const handleEditGallery = (item: GalleryItem) => {
    const { id, ...rest } = item;
    setEditingGalleryId(id);
    setGalleryForm(rest);
  };

  const handleRemoveGallery = async (id: string) => {
    await runSave(
      () => saveGallery(gallery.filter((item) => item.id !== id)),
      'Photo removed.'
    );
    if (editingGalleryId === id) {
      setEditingGalleryId(null);
      setGalleryForm(EMPTY_GALLERY);
    }
  };

  const handleDeliverySubmit = async (e: FormEvent) => {
    e.preventDefault();
    const next = editingDeliveryId
      ? deliveries.map((item) =>
          item.id === editingDeliveryId ? { ...deliveryForm, id: editingDeliveryId } : item
        )
      : [...deliveries, { ...deliveryForm, id: `delivery-${Date.now()}` }];

    await runSave(
      () => saveDeliveries(next),
      editingDeliveryId ? 'Arrival updated.' : 'Arrival added.'
    );
    setEditingDeliveryId(null);
    setDeliveryForm(EMPTY_DELIVERY);
  };

  const handleEditDelivery = (item: BlogPost) => {
    const { id, ...rest } = item;
    setEditingDeliveryId(id);
    setDeliveryForm(rest);
  };

  const handleRemoveDelivery = async (id: string) => {
    await runSave(
      () => saveDeliveries(deliveries.filter((item) => item.id !== id)),
      'Arrival removed.'
    );
    if (editingDeliveryId === id) {
      setEditingDeliveryId(null);
      setDeliveryForm(EMPTY_DELIVERY);
    }
  };

  return (
    <>
      <BreadcrumbHeader
        title="Admin Manager"
        items={[
          { label: 'Home', to: '/' },
          { label: 'Admin' },
        ]}
      />

      <section className="admin-editorial">
        <div className="container">
          {!isUnlocked ? (
            <div className="row justify-content-center">
              <div className="col-md-6 col-lg-5">
                <div className="contact-editorial-card">
                  <span className="vehicle-editorial-tag d-block mb-1">Restricted Access</span>
                  <h3 className="contact-editorial-title mb-2">Admin Unlock</h3>
                  <p className="contact-editorial-sub mb-4">
                    Enter the admin passcode to manage Our Vehicles, Gallery, and Recent Arrivals.
                    <br />
                    <small className="text-muted">Default passcode: mekina2026</small>
                  </p>
                  <form onSubmit={handleUnlock}>
                    <div className="mb-3">
                      <input
                        type="password"
                        className="form-control contact-editorial-input py-3 px-3"
                        placeholder="Enter admin passcode"
                        value={passcode}
                        onChange={(e) => {
                          setPasscode(e.target.value);
                          setAuthError('');
                        }}
                        required
                      />
                    </div>
                    {authError && <p className="text-primary small fw-semibold">{authError}</p>}
                    <button type="submit" className="hero-cta-pill border-0 w-100">
                      Unlock Panel
                    </button>
                  </form>
                </div>
              </div>
            </div>
          ) : (
            <>
              <div className="admin-toolbar">
                <div className="admin-tabs">
                  <button
                    type="button"
                    className={`admin-tab-btn${activeTab === 'vehicles' ? ' active' : ''}`}
                    onClick={() => setActiveTab('vehicles')}
                  >
                    Our Vehicles ({vehicles.length})
                  </button>
                  <button
                    type="button"
                    className={`admin-tab-btn${activeTab === 'gallery' ? ' active' : ''}`}
                    onClick={() => setActiveTab('gallery')}
                  >
                    Gallery ({gallery.length})
                  </button>
                  <button
                    type="button"
                    className={`admin-tab-btn${activeTab === 'deliveries' ? ' active' : ''}`}
                    onClick={() => setActiveTab('deliveries')}
                  >
                    Recent Arrivals ({deliveries.length})
                  </button>
                </div>

                <div className="d-flex align-items-center gap-2 flex-wrap">
                  <span className="vehicle-editorial-tag">
                    {isSupabaseConfigured ? 'Supabase: Connected' : 'Local Mode'}
                  </span>
                  <button type="button" className="admin-reset-btn" onClick={handleLock}>
                    <i className="fas fa-lock me-2"></i>Lock Admin
                  </button>
                </div>
              </div>

              {statusMessage && (
                <div className="mb-4 contact-editorial-success">{statusMessage}</div>
              )}

              {activeTab === 'vehicles' && (
                <div className="row g-4">
                  <div className="col-lg-5">
                    <div className="contact-editorial-card">
                      <div className="d-flex justify-content-between align-items-center mb-3">
                        <h4 className="contact-editorial-title mb-0">
                          {editingVehicleId ? 'Update Vehicle' : 'Add Vehicle'}
                        </h4>
                        <button
                          type="button"
                          className="admin-reset-btn"
                          disabled={isBusy}
                          onClick={() =>
                            runSave(() => saveVehicles(VEHICLES), 'Vehicles reset to defaults.')
                          }
                        >
                          Reset Defaults
                        </button>
                      </div>
                      <form onSubmit={handleVehicleSubmit} className="row g-3">
                        <div className="col-12">
                          <input
                            type="text"
                            className="form-control contact-editorial-input py-2 px-3"
                            placeholder="Vehicle Name (e.g. Mercedes Benz R3)"
                            value={vehicleForm.name}
                            onChange={(e) =>
                              setVehicleForm({ ...vehicleForm, name: e.target.value })
                            }
                            required
                          />
                        </div>
                        <div className="col-6">
                          <input
                            type="text"
                            className="form-control contact-editorial-input py-2 px-3"
                            placeholder="Price (e.g. $42,500)"
                            value={vehicleForm.pricePerDay}
                            onChange={(e) =>
                              setVehicleForm({ ...vehicleForm, pricePerDay: e.target.value })
                            }
                            required
                          />
                        </div>
                        <div className="col-6">
                          <input
                            type="text"
                            className="form-control contact-editorial-input py-2 px-3"
                            placeholder="Year (e.g. 2025)"
                            value={vehicleForm.year}
                            onChange={(e) =>
                              setVehicleForm({ ...vehicleForm, year: e.target.value })
                            }
                            required
                          />
                        </div>
                        <div className="col-6">
                          <input
                            type="text"
                            className="form-control contact-editorial-input py-2 px-3"
                            placeholder="Fuel (e.g. Hybrid)"
                            value={vehicleForm.fuel}
                            onChange={(e) =>
                              setVehicleForm({ ...vehicleForm, fuel: e.target.value })
                            }
                            required
                          />
                        </div>
                        <div className="col-6">
                          <input
                            type="text"
                            className="form-control contact-editorial-input py-2 px-3"
                            placeholder="Seats (e.g. 5 Seat)"
                            value={vehicleForm.seats}
                            onChange={(e) =>
                              setVehicleForm({ ...vehicleForm, seats: e.target.value })
                            }
                            required
                          />
                        </div>
                        <div className="col-6">
                          <input
                            type="text"
                            className="form-control contact-editorial-input py-2 px-3"
                            placeholder="Transmission (e.g. AWD)"
                            value={vehicleForm.transmissionType}
                            onChange={(e) =>
                              setVehicleForm({
                                ...vehicleForm,
                                transmissionType: e.target.value,
                              })
                            }
                            required
                          />
                        </div>
                        <div className="col-6">
                          <input
                            type="text"
                            className="form-control contact-editorial-input py-2 px-3"
                            placeholder="Mileage (e.g. 12K km)"
                            value={vehicleForm.mileage}
                            onChange={(e) =>
                              setVehicleForm({ ...vehicleForm, mileage: e.target.value })
                            }
                            required
                          />
                        </div>
                        <div className="col-12">
                          <input
                            type="text"
                            className="form-control contact-editorial-input py-2 px-3 mb-2"
                            placeholder="Image URL or /assets/car-1.png"
                            value={vehicleForm.image}
                            onChange={(e) =>
                              setVehicleForm({ ...vehicleForm, image: e.target.value })
                            }
                            required
                          />
                          <input
                            type="file"
                            accept="image/*"
                            className="form-control contact-editorial-input py-2 px-3"
                            disabled={isBusy}
                            onChange={(e) =>
                              handleImageUpload(e, (url) =>
                                setVehicleForm({ ...vehicleForm, image: url })
                              )
                            }
                          />
                        </div>
                        <div className="col-12 d-flex gap-2">
                          <button
                            type="submit"
                            className="hero-cta-pill border-0 flex-grow-1"
                            disabled={isBusy}
                          >
                            {isBusy
                              ? 'Saving...'
                              : editingVehicleId
                                ? 'Update Vehicle'
                                : 'Add Vehicle'}
                          </button>
                          {editingVehicleId && (
                            <button
                              type="button"
                              className="admin-reset-btn"
                              onClick={() => {
                                setEditingVehicleId(null);
                                setVehicleForm(EMPTY_VEHICLE);
                              }}
                            >
                              Cancel
                            </button>
                          )}
                        </div>
                      </form>
                    </div>
                  </div>

                  <div className="col-lg-7">
                    <div className="d-flex flex-column gap-3">
                      {vehicles.map((item) => (
                        <div key={item.id} className="admin-item-card">
                          <img src={item.image} alt={item.name} className="admin-item-thumb" />
                          <div className="flex-grow-1">
                            <h5 className="admin-item-title mb-1">{item.name}</h5>
                            <div className="admin-item-meta">
                              {item.pricePerDay} • {item.year} • {item.fuel} • {item.mileage}
                            </div>
                          </div>
                          <div className="d-flex gap-2">
                            <button
                              type="button"
                              className="admin-action-btn"
                              onClick={() => handleEditVehicle(item)}
                            >
                              Edit
                            </button>
                            <button
                              type="button"
                              className="admin-action-btn admin-delete-btn"
                              disabled={isBusy}
                              onClick={() => handleRemoveVehicle(item.id)}
                            >
                              Remove
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'gallery' && (
                <div className="row g-4">
                  <div className="col-lg-5">
                    <div className="contact-editorial-card">
                      <div className="d-flex justify-content-between align-items-center mb-3">
                        <h4 className="contact-editorial-title mb-0">
                          {editingGalleryId ? 'Update Photo' : 'Add Photo'}
                        </h4>
                        <button
                          type="button"
                          className="admin-reset-btn"
                          disabled={isBusy}
                          onClick={() =>
                            runSave(
                              () => saveGallery(DEFAULT_GALLERY_ITEMS),
                              'Gallery reset to defaults.'
                            )
                          }
                        >
                          Reset Defaults
                        </button>
                      </div>
                      <form onSubmit={handleGallerySubmit} className="row g-3">
                        <div className="col-12">
                          <input
                            type="text"
                            className="form-control contact-editorial-input py-2 px-3"
                            placeholder="Photo Label (alt text)"
                            value={galleryForm.label}
                            onChange={(e) =>
                              setGalleryForm({ ...galleryForm, label: e.target.value })
                            }
                            required
                          />
                        </div>
                        <div className="col-12">
                          <input
                            type="text"
                            className="form-control contact-editorial-input py-2 px-3 mb-2"
                            placeholder="Image URL or /assets/carousel-1.jpg"
                            value={galleryForm.image}
                            onChange={(e) =>
                              setGalleryForm({ ...galleryForm, image: e.target.value })
                            }
                            required
                          />
                          <input
                            type="file"
                            accept="image/*"
                            className="form-control contact-editorial-input py-2 px-3"
                            disabled={isBusy}
                            onChange={(e) =>
                              handleImageUpload(e, (url) =>
                                setGalleryForm({ ...galleryForm, image: url })
                              )
                            }
                          />
                        </div>
                        <div className="col-12 d-flex gap-2">
                          <button
                            type="submit"
                            className="hero-cta-pill border-0 flex-grow-1"
                            disabled={isBusy}
                          >
                            {isBusy
                              ? 'Saving...'
                              : editingGalleryId
                                ? 'Update Photo'
                                : 'Add Photo'}
                          </button>
                          {editingGalleryId && (
                            <button
                              type="button"
                              className="admin-reset-btn"
                              onClick={() => {
                                setEditingGalleryId(null);
                                setGalleryForm(EMPTY_GALLERY);
                              }}
                            >
                              Cancel
                            </button>
                          )}
                        </div>
                      </form>
                    </div>
                  </div>

                  <div className="col-lg-7">
                    <div className="d-flex flex-column gap-3">
                      {gallery.map((item) => (
                        <div key={item.id} className="admin-item-card">
                          <img src={item.image} alt={item.label} className="admin-item-thumb" />
                          <div className="flex-grow-1">
                            <h5 className="admin-item-title mb-1">{item.label}</h5>
                            <div className="admin-item-meta text-truncate">{item.image}</div>
                          </div>
                          <div className="d-flex gap-2">
                            <button
                              type="button"
                              className="admin-action-btn"
                              onClick={() => handleEditGallery(item)}
                            >
                              Edit
                            </button>
                            <button
                              type="button"
                              className="admin-action-btn admin-delete-btn"
                              disabled={isBusy}
                              onClick={() => handleRemoveGallery(item.id)}
                            >
                              Remove
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'deliveries' && (
                <div className="row g-4">
                  <div className="col-lg-5">
                    <div className="contact-editorial-card">
                      <div className="d-flex justify-content-between align-items-center mb-3">
                        <h4 className="contact-editorial-title mb-0">
                          {editingDeliveryId ? 'Update Arrival' : 'Add Arrival'}
                        </h4>
                        <button
                          type="button"
                          className="admin-reset-btn"
                          disabled={isBusy}
                          onClick={() =>
                            runSave(
                              () => saveDeliveries(BLOG_POSTS),
                              'Recent arrivals reset to defaults.'
                            )
                          }
                        >
                          Reset Defaults
                        </button>
                      </div>
                      <form onSubmit={handleDeliverySubmit} className="row g-3">
                        <div className="col-12">
                          <input
                            type="text"
                            className="form-control contact-editorial-input py-2 px-3"
                            placeholder="Title (e.g. Direct Port Delivery)"
                            value={deliveryForm.title}
                            onChange={(e) =>
                              setDeliveryForm({ ...deliveryForm, title: e.target.value })
                            }
                            required
                          />
                        </div>
                        <div className="col-6">
                          <input
                            type="text"
                            className="form-control contact-editorial-input py-2 px-3"
                            placeholder="Status Badge (e.g. Delivered • Dec 2025)"
                            value={deliveryForm.date}
                            onChange={(e) =>
                              setDeliveryForm({ ...deliveryForm, date: e.target.value })
                            }
                            required
                          />
                        </div>
                        <div className="col-6">
                          <input
                            type="text"
                            className="form-control contact-editorial-input py-2 px-3"
                            placeholder="Origin (e.g. Imported from Germany)"
                            value={deliveryForm.origin}
                            onChange={(e) =>
                              setDeliveryForm({ ...deliveryForm, origin: e.target.value })
                            }
                            required
                          />
                        </div>
                        <div className="col-12">
                          <input
                            type="text"
                            className="form-control contact-editorial-input py-2 px-3 mb-2"
                            placeholder="Image URL or /assets/blog-1.jpg"
                            value={deliveryForm.image}
                            onChange={(e) =>
                              setDeliveryForm({ ...deliveryForm, image: e.target.value })
                            }
                            required
                          />
                          <input
                            type="file"
                            accept="image/*"
                            className="form-control contact-editorial-input py-2 px-3"
                            disabled={isBusy}
                            onChange={(e) =>
                              handleImageUpload(e, (url) =>
                                setDeliveryForm({ ...deliveryForm, image: url })
                              )
                            }
                          />
                        </div>
                        <div className="col-12 d-flex gap-2">
                          <button
                            type="submit"
                            className="hero-cta-pill border-0 flex-grow-1"
                            disabled={isBusy}
                          >
                            {isBusy
                              ? 'Saving...'
                              : editingDeliveryId
                                ? 'Update Arrival'
                                : 'Add Arrival'}
                          </button>
                          {editingDeliveryId && (
                            <button
                              type="button"
                              className="admin-reset-btn"
                              onClick={() => {
                                setEditingDeliveryId(null);
                                setDeliveryForm(EMPTY_DELIVERY);
                              }}
                            >
                              Cancel
                            </button>
                          )}
                        </div>
                      </form>
                    </div>
                  </div>

                  <div className="col-lg-7">
                    <div className="d-flex flex-column gap-3">
                      {deliveries.map((item) => (
                        <div key={item.id} className="admin-item-card">
                          <img src={item.image} alt={item.title} className="admin-item-thumb" />
                          <div className="flex-grow-1">
                            <h5 className="admin-item-title mb-1">{item.title}</h5>
                            <div className="admin-item-meta">
                              {item.date} • {item.origin}
                            </div>
                          </div>
                          <div className="d-flex gap-2">
                            <button
                              type="button"
                              className="admin-action-btn"
                              onClick={() => handleEditDelivery(item)}
                            >
                              Edit
                            </button>
                            <button
                              type="button"
                              className="admin-action-btn admin-delete-btn"
                              disabled={isBusy}
                              onClick={() => handleRemoveDelivery(item.id)}
                            >
                              Remove
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </section>
    </>
  );
}
