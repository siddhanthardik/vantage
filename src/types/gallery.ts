export interface GalleryCategoryItem {
  id: string;
  name: string;
  slug: string;
  description?: string | null;
  displayOrder: number;
  isActive: boolean;
  _count?: { images: number };
  createdAt?: string | Date;
  updatedAt?: string | Date;
}

export interface GalleryImageItem {
  id: string;
  title?: string | null;
  description?: string | null;
  altText?: string | null;
  imageUrl: string;
  isFeatured: boolean;
  isPublished: boolean;
  displayOrder: number;
  categories: Array<{
    id: string;
    name: string;
    slug: string;
    isActive?: boolean;
  }>;
  createdAt?: string | Date;
  updatedAt?: string | Date;
}
