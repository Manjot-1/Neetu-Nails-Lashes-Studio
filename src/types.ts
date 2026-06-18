/**
 * Types and interfaces for Neetu Nails and Lashes Studio
 */

export interface Service {
  id: string;
  name: string;
  category: "nails" | "lashes" | "bridal" | "package";
  description: string;
  benefits: string[];
  priceRange: string;
  duration: string;
  imageUrl: string;
  cities?: ("Rishikesh" | "Dehradun" | "Haridwar")[];
}

export type BookingStatus = "pending" | "approved" | "rejected" | "completed";

export interface Booking {
  id: string;
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  city: "Rishikesh" | "Dehradun" | "Haridwar";
  serviceId: string;
  serviceName: string;
  date: string; // YYYY-MM-DD
  timeSlot: string; // e.g., "10:00 AM", "02:30 PM"
  status: BookingStatus;
  message?: string;
  createdAt: string;
  notes?: string;
  pointsEarned?: number;
  pointsRedeemed?: number;
  discountApplied?: number;
}

export interface GalleryItem {
  id: string;
  imageUrl: string;
  category: "nail-art" | "bridal-nails" | "lash-extensions" | "transformations";
  title: string;
  description: string;
}

export interface Review {
  id: string;
  name: string;
  location: string;
  rating: number;
  comment: string;
  imageUrl: string;
  date: string;
}

export interface BeforeAfterPair {
  id: string;
  label: string;
  beforeUrl: string;
  afterUrl: string;
  category: "nails" | "lashes";
  description: string;
}

export interface AdminAnalytics {
  totalBookings: number;
  pendingCount: number;
  approvedCount: number;
  completedCount: number;
  estimatedRevenue: number;
  byCity: {
    Rishikesh: number;
    Dehradun: number;
    Haridwar: number;
  };
  byService: {
    [serviceName: string]: number;
  };
}
