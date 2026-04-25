import type { CatalogueCategory } from "@/lib/types";

export const siteConfig = {
  name: "Sunset Glitter Jewellery",
  tagline: "Fusion pieces for those who refuse to fit in.",
  trustPoints: [
    "Free delivery over Rs 999",
    "Complimentary gift wrapping",
    "Secure Razorpay checkout",
    "Handcrafted in India"
  ],
  exchangePolicy:
    "No returns or refunds. One-time size exchange only for sizing issues within 7 days of delivery. Rs 49 exchange delivery charge applies."
};

export const categoryLabels: Record<CatalogueCategory, string> = {
  rings: "Rings",
  necklaces: "Necklaces",
  earrings: "Earrings",
  bracelets: "Bracelets",
  anklets: "Anklets"
};

export const primaryNavCategories: CatalogueCategory[] = [
  "rings",
  "necklaces",
  "earrings",
  "bracelets"
];

