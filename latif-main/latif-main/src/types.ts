export interface Service {
  id: string;
  name: string;
  category: "hair" | "bridal" | "skin" | "vip";
  priceMin: number;
  priceMax: number;
  duration: string;
  description: string;
  features: string[];
}

export interface Artist {
  id: string;
  name: string;
  role: "Creative Director" | "Senior Stylist" | "Salon Artist";
  experience: string;
  specialty: string;
  priceModifier: number; // Multiplier of base service cost
}

export interface GalleryItem {
  id: string;
  title: string;
  category: "all" | "interior" | "bridal" | "hair" | "skin";
  image: string;
  description: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  rating: number;
  text: string;
  serviceReceived: string;
}

export interface ConsultationForm {
  name: string;
  phone: string;
  category: string;
  concern: string;
  preferences: string;
}
