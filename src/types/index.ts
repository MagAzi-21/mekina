export interface Vehicle {
  id: string;
  name: string;
  image: string;
  rating: number;
  fullStars: number;
  pricePerDay: string;
  seats: string;
  transmissionType: string;
  fuel: string;
  year: string;
  gearbox: string;
  mileage: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  image: string;
  delay: string;
}

export interface BlogPost {
  id: string;
  title: string;
  date: string;
  author: string;
  avatar: string;
  origin: string;
  excerpt: string;
  image: string;
  delay: string;
}

export interface GalleryItem {
  id: string;
  image: string;
  label: string;
}

export interface BreadcrumbItem {
  label: string;
  to?: string;
}
