import Link from "next/link";
import { Heart, Menu, Search, ShoppingBag, UserCircle2 } from "lucide-react";
import { primaryNavCategories, siteConfig } from "@/lib/site";
import { categoryLabels } from "@/lib/site";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-border/80 bg-white/90 backdrop-blur">
      <div className="page-shell flex h-16 items-center justify-between gap-4">
        <Link href="/" className="min-w-0">
          <div className="font-serif text-lg text-plum sm:text-xl">
            <span className="text-rose">Sunset</span> Glitter Jewellery
          </div>
        </Link>

        <nav className="hidden items-center gap-5 md:flex">
          {primaryNavCategories.map((category) => (
            <Link
              key={category}
              href={`/collections/${category}`}
              className="text-sm text-plum/75 transition hover:text-plum"
            >
              {categoryLabels[category]}
            </Link>
          ))}
          <Link
            href="/collections/rings"
            className="text-sm font-medium text-rose transition hover:text-rose-deep"
          >
            Shop All
          </Link>
        </nav>

        <div className="flex items-center gap-2 text-plum">
          <button
            type="button"
            aria-label="Open search"
            className="hidden h-11 w-11 items-center justify-center rounded-full border border-border bg-blush-soft md:inline-flex"
          >
            <Search className="h-4 w-4" />
          </button>
          <button
            type="button"
            aria-label="Wishlist"
            className="hidden h-11 w-11 items-center justify-center rounded-full border border-border bg-blush-soft md:inline-flex"
          >
            <Heart className="h-4 w-4" />
          </button>
          <button
            type="button"
            aria-label="Cart"
            className="relative inline-flex h-11 w-11 items-center justify-center rounded-full border border-border bg-blush-soft"
          >
            <ShoppingBag className="h-4 w-4" />
            <span className="absolute right-1.5 top-1.5 inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-rose px-1 text-[10px] font-semibold text-white">
              0
            </span>
          </button>
          <Link
            href="/account"
            aria-label="Account"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border bg-blush-soft"
          >
            <UserCircle2 className="h-4 w-4" />
          </Link>
          <button
            type="button"
            aria-label="Open menu"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border bg-blush-soft md:hidden"
          >
            <Menu className="h-4 w-4" />
          </button>
        </div>
      </div>
      <div className="border-t border-border/70 bg-blush-soft">
        <div className="page-shell py-2 text-center text-xs text-plum/70">
          {siteConfig.tagline}
        </div>
      </div>
    </header>
  );
}

