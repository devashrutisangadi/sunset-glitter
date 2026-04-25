import Link from "next/link";
import { ArrowRight, Gift, ShieldCheck, Sparkles, Truck } from "lucide-react";
import { EmptyState } from "@/components/empty-state";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { ProductCard } from "@/components/product-card";
import { getCategorySummary, getFeaturedProducts } from "@/lib/catalog";
import { siteConfig } from "@/lib/site";

const trustIcons = [Truck, Gift, ShieldCheck, Sparkles];

export default function HomePage() {
  const categorySummary = getCategorySummary();
  const featuredProducts = getFeaturedProducts();

  return (
    <main>
      <SiteHeader />

      <section className="page-shell py-8 sm:py-10">
        <div className="grid gap-6 overflow-hidden rounded-[32px] border border-border bg-white shadow-card lg:grid-cols-[1.05fr,0.95fr]">
          <div className="p-8 sm:p-10 lg:p-12">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-rose/80">
              Sunset Glitter Jewellery
            </p>
            <h1 className="mt-4 max-w-xl font-serif text-4xl leading-tight text-plum sm:text-5xl">
              Fusion pieces for those who refuse to fit in.
            </h1>
            <p className="mt-5 max-w-2xl text-sm leading-7 text-plum/70 sm:text-base">
              Phase 1 now includes the storefront foundation, category browsing,
              product-route gating, account access, and the admin entry gate.
              Published product cards will appear automatically once client
              content is approved and promoted from Draft to Active.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/collections/rings"
                className="inline-flex items-center gap-2 rounded-full bg-rose px-5 py-3 text-sm font-semibold text-white transition hover:bg-rose-deep"
              >
                Shop the Collection
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/account"
                className="inline-flex rounded-full border border-plum px-5 py-3 text-sm font-semibold text-plum transition hover:bg-blush-soft"
              >
                View Lookbook
              </Link>
            </div>
          </div>

          <div className="min-h-[320px] bg-[linear-gradient(135deg,#fdf0f5_0%,#d8ede3_100%)] p-8 sm:p-10">
            <div className="flex h-full min-h-[260px] items-end rounded-[28px] border border-white/60 bg-white/50 p-6 backdrop-blur">
              <div className="max-w-md">
                <p className="text-xs uppercase tracking-[0.18em] text-plum/55">
                  Content policy first
                </p>
                <h2 className="mt-3 font-serif text-3xl text-plum">
                  Client-owned imagery only
                </h2>
                <p className="mt-4 text-sm leading-6 text-plum/70">
                  No placeholder products are shown in the customer experience.
                  Draft catalogue records can exist behind the scenes, but only
                  complete client-provided items are allowed to go live.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-sage-soft/60">
        <div className="page-shell grid gap-4 py-4 sm:grid-cols-2 xl:grid-cols-4">
          {siteConfig.trustPoints.map((item, index) => {
            const Icon = trustIcons[index];
            return (
              <div
                key={item}
                className="flex items-center gap-3 rounded-2xl bg-white/60 px-4 py-4"
              >
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-plum">
                  <Icon className="h-4 w-4" />
                </div>
                <span className="text-sm font-medium text-plum/75">{item}</span>
              </div>
            );
          })}
        </div>
      </section>

      <section className="page-shell py-14">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-rose/80">
              Shop by category
            </p>
            <h2 className="mt-3 font-serif text-3xl text-plum">Browse the catalogue</h2>
          </div>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {categorySummary.map((category, index) => (
            <Link
              key={category.slug}
              href={`/collections/${category.slug}`}
              className="group rounded-3xl border border-border bg-white p-6 shadow-card transition hover:-translate-y-0.5"
            >
              <div
                className={`inline-flex h-14 w-14 items-center justify-center rounded-2xl ${
                  index % 2 === 0 ? "bg-blush" : "bg-sage-soft"
                } font-serif text-xl text-plum`}
              >
                {category.label.slice(0, 1)}
              </div>
              <h3 className="mt-6 font-serif text-2xl text-plum">{category.label}</h3>
              <p className="mt-2 text-sm text-plum/65">
                {category.productCount} published products
              </p>
            </Link>
          ))}
        </div>
      </section>

      <section className="page-shell pb-14">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-rose/80">
              New arrivals
            </p>
            <h2 className="mt-3 font-serif text-3xl text-plum">
              Featured client-approved products
            </h2>
          </div>
        </div>

        <div className="mt-8">
          {featuredProducts.length ? (
            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
              {featuredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <EmptyState
              title="New arrivals will appear here once products are approved"
              description="Phase 1 respects the PRD content policy, so only fully complete client-provided products can be published. The catalogue foundation is ready; the public cards stay hidden until then."
              ctaHref="/collections/rings"
              ctaLabel="Browse categories"
            />
          )}
        </div>
      </section>

      <section className="border-t border-border bg-white">
        <div className="page-shell grid gap-5 py-14 lg:grid-cols-[1fr,auto] lg:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-rose/80">
              Newsletter
            </p>
            <h2 className="mt-3 font-serif text-3xl text-plum">
              Get 15% off your first order
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-plum/70">
              Email capture UI is ready for integration. We&apos;re keeping the
              experience lightweight in Phase 1 while the core storefront routes
              settle in.
            </p>
          </div>
          <form className="grid gap-3 sm:min-w-[420px] sm:grid-cols-[1fr,auto]">
            <input
              type="email"
              placeholder="Enter your email"
              className="h-12 rounded-full border border-border bg-blush-soft px-5 text-sm text-plum outline-none focus:border-rose"
            />
            <button
              type="button"
              className="h-12 rounded-full bg-plum px-6 text-sm font-semibold text-white transition hover:opacity-95"
            >
              Subscribe
            </button>
          </form>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
