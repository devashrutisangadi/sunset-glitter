import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { EmptyState } from "@/components/empty-state";
import { ProductCard } from "@/components/product-card";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { getPublishedProductsByCategory } from "@/lib/catalog";
import { categoryLabels } from "@/lib/site";
import { catalogueCategories, type CatalogueCategory } from "@/lib/types";

type PageProps = {
  params: {
    category: string;
  };
};

export async function generateMetadata({
  params
}: PageProps): Promise<Metadata> {
  const category = params.category as CatalogueCategory;
  return {
    title: catalogueCategories.includes(category)
      ? `${categoryLabels[category]} | Sunset Glitter Jewellery`
      : "Collection | Sunset Glitter Jewellery"
  };
}

export default function CategoryPage({ params }: PageProps) {
  const category = params.category as CatalogueCategory;

  if (!catalogueCategories.includes(category)) {
    notFound();
  }

  const products = getPublishedProductsByCategory(category);

  return (
    <main>
      <SiteHeader />

      <section className="page-shell py-10">
        <div className="rounded-[32px] border border-border bg-white p-8 shadow-card sm:p-10">
          <p className="text-sm text-plum/55">
            <Link href="/" className="transition hover:text-plum">
              Home
            </Link>{" "}
            / <span className="text-plum">{categoryLabels[category]}</span>
          </p>
          <h1 className="mt-4 font-serif text-4xl text-plum">
            {categoryLabels[category]}
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-plum/70">
            Live product count updates from the catalogue source. Draft and
            incomplete items stay invisible to customers by design.
          </p>
          <div className="mt-6 inline-flex rounded-full bg-blush px-4 py-2 text-sm font-medium text-plum">
            {products.length} published products
          </div>
        </div>
      </section>

      <section className="page-shell pb-16">
        <div className="flex flex-wrap gap-3">
          <span className="rounded-full bg-plum px-4 py-2 text-sm font-semibold text-white">
            {categoryLabels[category]}
          </span>
          {catalogueCategories
            .filter((item) => item !== category)
            .map((item) => (
              <Link
                key={item}
                href={`/collections/${item}`}
                className="rounded-full border border-border bg-white px-4 py-2 text-sm font-medium text-plum/70 transition hover:text-plum"
              >
                {categoryLabels[item]}
              </Link>
            ))}
          <span className="rounded-full border border-border bg-white px-4 py-2 text-sm font-medium text-plum/70">
            Sale
          </span>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-border bg-white p-5">
          <p className="text-sm text-plum/70">
            Sort options are ready for `Newest First`, `Price: Low to High`, and
            `Most Popular`.
          </p>
          <select className="h-11 rounded-full border border-border bg-blush-soft px-4 text-sm text-plum outline-none">
            <option>Newest First</option>
            <option>Price: Low to High</option>
            <option>Most Popular</option>
          </select>
        </div>

        <div className="mt-8">
          {products.length ? (
            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <EmptyState
              title={`No published ${categoryLabels[category].toLowerCase()} yet`}
              description="This category page is live and ready, but Phase 1 keeps draft products hidden until client-provided images and descriptions are complete."
              ctaHref="/account"
              ctaLabel="Open account"
            />
          )}
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
