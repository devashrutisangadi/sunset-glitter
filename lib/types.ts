export const catalogueCategories = [
  "rings",
  "necklaces",
  "earrings",
  "bracelets",
  "anklets"
] as const;

export type CatalogueCategory = (typeof catalogueCategories)[number];

export type ProductStatus = "draft" | "active" | "out_of_stock";

export type ProductVariantOption = {
  label: string;
  stock: number;
};

export type Product = {
  id: string;
  slug: string;
  itemCode: string;
  name: string;
  category: CatalogueCategory;
  collectionName?: string;
  price: number;
  mrp?: number;
  sizes: ProductVariantOption[];
  colours: string[];
  metalColours: string[];
  description?: string;
  imageUrls: string[];
  featured: boolean;
  status: ProductStatus;
  rating: number;
  reviewCount: number;
  viewCount: number;
  wishlistCount: number;
  createdAt: string;
};

export type UserProfile = {
  id: string;
  displayName: string;
  email: string;
  phone?: string;
  isAdmin: boolean;
  wishlist: string[];
};

