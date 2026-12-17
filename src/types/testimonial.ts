export interface TestimonialItem {
  id: string;
  clientName: string;
  designation?: string | null;
  content: string;
  rating: number;
  image?: string | null;
  category?: string | null;
  testimonialDate?: string | null;
  isFeatured: boolean;
  isPublished: boolean;
  displayOrder: number;
  createdAt?: string | Date;
  updatedAt?: string | Date;
}

export interface TestimonialFormData {
  clientName: string;
  designation: string;
  content: string;
  rating: number;
  image: string;
  category: string;
  testimonialDate: string;
  isFeatured: boolean;
  isPublished: boolean;
  displayOrder: number;
}
