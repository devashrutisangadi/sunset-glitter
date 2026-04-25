import { categoryLabels } from "@/lib/site";
import {
  catalogueCategories,
  type CatalogueCategory,
  type Product
} from "@/lib/types";

const phaseOneSeedProducts: Product[] = [
  {
    id: "sgj-ring-001",
    slug: "sgj-ring-001",
    itemCode: "SGJ-R-001",
    name: "Client Content Pending Ring",
    category: "rings",
    collectionName: "Pending Intake",
    price: 0,
    mrp: undefined,
    sizes: [],
    colours: [],
    metalColours: [],
    description: undefined,
    imageUrls: [],
    featured: false,
    status: "draft",
    rating: 0,
    reviewCount: 0,
    viewCount: 0,
    wishlistCount: 0,
    createdAt: "2026-04-01T00:00:00.000Z"
  },
  {
    id: "sgj-necklace-001",
    slug: "sgj-necklace-001",
    itemCode: "SGJ-N-001",
    name: "Client Content Pending Necklace",
    category: "necklaces",
    collectionName: "Pending Intake",
    price: 0,
    sizes: [],
    colours: [],
    metalColours: [],
    description: undefined,
    imageUrls: [],
    featured: false,
    status: "draft",
    rating: 0,
    reviewCount: 0,
    viewCount: 0,
    wishlistCount: 0,
    createdAt: "2026-04-02T00:00:00.000Z"
  }
];

const hasRequiredClientContent = (product: Product) =>
  Boolean(product.description?.trim()) && product.imageUrls.length >= 1;

export const getSeedProducts = () => phaseOneSeedProducts;

export const getPublishedProducts = () =>
  phaseOneSeedProducts.filter(
    (product) => product.status === "active" && hasRequiredClientContent(product)
  );

export const getFeaturedProducts = () =>
  getPublishedProducts().filter((product) => product.featured);

export const getPublishedProductsByCategory = (category: CatalogueCategory) =>
  getPublishedProducts().filter((product) => product.category === category);

export const getProductById = (productId: string) =>
  getPublishedProducts().find(
    (product) => product.id === productId || product.slug === productId
  );

export const getCategorySummary = () =>
  catalogueCategories.map((category) => ({
    slug: category,
    label: categoryLabels[category],
    productCount: getPublishedProductsByCategory(category).length
  }));

