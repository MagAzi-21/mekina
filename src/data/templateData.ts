import { BlogPost, TeamMember, Vehicle } from '../types';

export const CAR_TYPE_OPTIONS = [
  { value: '1', label: 'VW Golf VII' },
  { value: '2', label: 'Audi A1 S-Line' },
  { value: '3', label: 'Toyota Camry' },
  { value: '4', label: 'BMW 320 ModernLine' },
];

export const TIME_OPTIONS = [
  '12:00AM',
  '1:00AM',
  '2:00AM',
  '3:00AM',
  '4:00AM',
  '5:00AM',
  '6:00AM',
  '7:00AM',
];

export const VEHICLES: Vehicle[] = [
  {
    id: 'car-1',
    name: 'Mercedes Benz R3',
    image: '/assets/car-1.png',
    rating: 4.9,
    fullStars: 5,
    pricePerDay: '$42,500',
    seats: '4 Seat',
    transmissionType: 'AT/MT',
    fuel: 'Petrol',
    year: '2024',
    gearbox: 'AUTO',
    mileage: '12K km',
  },
  {
    id: 'car-2',
    name: 'Toyota Corolla Cross',
    image: '/assets/car-2.png',
    rating: 4.7,
    fullStars: 5,
    pricePerDay: '$28,900',
    seats: '5 Seat',
    transmissionType: 'AT/MT',
    fuel: 'Hybrid',
    year: '2024',
    gearbox: 'AUTO',
    mileage: '8K km',
  },
  {
    id: 'car-3',
    name: 'Tesla Model S Plaid',
    image: '/assets/car-3.png',
    rating: 4.9,
    fullStars: 5,
    pricePerDay: '$68,000',
    seats: '5 Seat',
    transmissionType: 'AWD',
    fuel: 'Electric',
    year: '2025',
    gearbox: 'AUTO',
    mileage: '4K km',
  },
  {
    id: 'car-4',
    name: 'Hyundai Kona Electric',
    image: '/assets/car-4.png',
    rating: 4.8,
    fullStars: 5,
    pricePerDay: '$34,200',
    seats: '5 Seat',
    transmissionType: 'FWD',
    fuel: 'Electric',
    year: '2024',
    gearbox: 'AUTO',
    mileage: '9K km',
  },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'team-1',
    name: 'Marcus Vance',
    role: 'Lead Vehicle Import Advisor',
    image: '/assets/team-1.jpg',
    delay: '0.1s',
  },
  {
    id: 'team-2',
    name: 'Daniel Brooks',
    role: 'Customs & Shipping Specialist',
    image: '/assets/team-2.jpg',
    delay: '0.25s',
  },
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'delivery-1',
    title: 'Direct Port Delivery',
    date: 'Delivered • Dec 2025',
    author: 'Claire K.',
    avatar: '/assets/testimonial-1.jpg',
    origin: 'Imported from Germany',
    excerpt:
      '"Mekina handled everything from auction verification to customs clearance. My car arrived spotless and ahead of schedule."',
    image: '/assets/blog-1.jpg',
    delay: '0.1s',
  },
  {
    id: 'delivery-2',
    title: 'Verified Auction Import',
    date: 'Cleared • Dec 2025',
    author: 'Sarah M.',
    avatar: '/assets/testimonial-2.jpg',
    origin: 'Imported from Japan',
    excerpt:
      '"Transparent landed pricing with zero hidden fees. The pre-shipment inspection report gave me complete peace of mind."',
    image: '/assets/blog-2.jpg',
    delay: '0.25s',
  },
  {
    id: 'delivery-3',
    title: 'Turnkey Handover',
    date: 'Delivered • Nov 2025',
    author: 'Liam T.',
    avatar: '/assets/testimonial-3.jpg',
    origin: 'Imported from UAE',
    excerpt:
      '"Smooth communication at every port milestone. Easily the most reliable car import team I have worked with."',
    image: '/assets/blog-3.jpg',
    delay: '0.4s',
  },
];
