import Link from "next/link";
import { Heart } from "lucide-react";
import { formatCurrency } from "@/lib/utils";
import type { Product } from "@/lib/types";
import { categoryLabels } from "@/lib/site";

export function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      href={`/product/${product.slug}`}
      className="group block overflow-hidden rounded-3xl border border-border bg-white shadow-card transition hover:-translate-y-0.5"
    >
      <div className="flex aspect-[4/4.6] items-center justify-center bg-gradient-to-br from-blush to-sage-soft">
        <div className="rounded-full border border-white/70 bg-white/75 px-4 py-2 text-xs font-medium text-plum/70">
          Client image
        </div>
      </div>
      <div className="space-y-3 p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-rose/80">
              {categoryLabels[product.category]}
            </p>
            <h3 className="mt-2 font-serif text-xl text-plum">{product.name}</h3>
          </div>
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-blush-soft text-plum/70">
            <Heart className="h-4 w-4" />
          </span>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-base font-semibold text-rose">
            {formatCurrency(product.price)}
          </span>
          {product.mrp ? (
            <span className="text-sm text-plum/45 line-through">
              {formatCurrency(product.mrp)}
            </span>
          ) : null}
        </div>
      </div>
    </Link>
  );
}

