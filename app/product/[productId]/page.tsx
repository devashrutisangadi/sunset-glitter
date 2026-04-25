import type { Metadata } from "next";
import Link from "next/link";
import { Heart, ShieldCheck, Sparkles, Truck } from "lucide-react";
import { notFound } from "next/navigation";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { getProductById } from "@/lib/catalog";
import { categoryLabels, siteConfig } from "@/lib/site";
import { formatCurrency } from "@/lib/utils";

type PageProps = {
  params: {
    productId: string;
  };
};

export async function generateMetadata({
  params
}: PageProps): Promise<Metadata> {
  const product = getProductById(params.productId);
  return {
    title: product
      ? `${product.name} | Sunset Glitter Jewellery`
      : "Product | Sunset Glitter Jewellery"
  };
}

export default function ProductPage({ params }: PageProps) {
  const product = getProductById(params.productId);

  if (!product) {
    notFound();
  }

  return (
    <main>
      <SiteHeader />

      <section className="page-shell py-10">
        <p className="text-sm text-plum/55">
          <Link href="/" className="transition hover:text-plum">
            Home
          </Link>{" "}
          /{" "}
          <Link
            href={`/collections/${product.category}`}
            className="transition hover:text-plum"
          >
            {categoryLabels[product.category]}
          </Link>{" "}
          / <span className="text-plum">{product.name}</span>
        </p>

        <div className="mt-6 grid gap-8 lg:grid-cols-[1.05fr,0.95fr]">
          <section className="grid gap-4 lg:grid-cols-[96px,1fr]">
            <div className="grid grid-cols-4 gap-3 lg:grid-cols-1">
              {product.imageUrls.slice(0, 5).map((imageUrl, index) => (
                <div
                  key={imageUrl}
                  className="flex aspect-square items-center justify-center rounded-2xl border border-border bg-white text-xs text-plum/60 shadow-card"
                >
                  {index + 1}
                </div>
              ))}
            </div>

            <div className="flex min-h-[420px] items-center justify-center rounded-[32px] border border-border bg-white shadow-card">
              <div className="rounded-full border border-border bg-blush px-5 py-3 text-sm text-plum/70">
                Client-provided product image
              </div>
            </div>
          </section>

          <section className="rounded-[32px] border border-border bg-white p-8 shadow-card">
            <p className="text-xs uppercase tracking-[0.22em] text-plum/50">
              Sunset Glitter Jewellery
            </p>
            <h1 className="mt-4 font-serif text-4xl text-plum">{product.name}</h1>

            <div className="mt-4 flex items-center gap-3 text-sm text-plum/65">
              <span className="text-gold">{"★".repeat(Math.round(product.rating || 5))}</span>
              <span>{product.reviewCount} reviews</span>
            </div>

            <div className="mt-6 flex flex-wrap items-end gap-3">
              <span className="text-3xl font-semibold text-rose">
                {formatCurrency(product.price)}
              </span>
              {product.mrp ? (
                <span className="text-lg text-plum/40 line-through">
                  {formatCurrency(product.mrp)}
                </span>
              ) : null}
            </div>

            <div className="mt-8">
              <p className="text-sm font-semibold text-plum">Sizes</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {product.sizes.map((size) => (
                  <button
                    key={size.label}
                    type="button"
                    className={`rounded-2xl border px-4 py-2 text-sm font-medium ${
                      size.stock > 0
                        ? "border-border bg-blush-soft text-plum"
                        : "border-border bg-white text-plum/35 line-through"
                    }`}
                  >
                    {size.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-8">
              <p className="text-sm font-semibold text-plum">Metal / colour</p>
              <div className="mt-3 flex flex-wrap gap-3">
                {product.metalColours.map((colour) => (
                  <span
                    key={colour}
                    className="inline-flex rounded-full border border-border bg-white px-4 py-2 text-sm text-plum"
                  >
                    {colour}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-8 flex gap-3">
              <button
                type="button"
                className="flex-1 rounded-full bg-rose px-5 py-3 text-sm font-semibold text-white transition hover:bg-rose-deep"
              >
                Add to Cart
              </button>
              <button
                type="button"
                aria-label="Add to wishlist"
                className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-border text-plum transition hover:bg-blush-soft"
              >
                <Heart className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-8 rounded-3xl bg-blush p-5">
              <p className="text-sm leading-7 text-plum/75">
                {product.description}
              </p>
            </div>

            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              <InfoPill icon={Truck} text="Free delivery over Rs 999" />
              <InfoPill
                icon={ShieldCheck}
                text="Size exchange available (Rs 49)"
              />
              <InfoPill icon={Sparkles} text="Handcrafted in India" />
            </div>
            <p className="mt-4 text-xs leading-5 text-plum/55">
              {siteConfig.exchangePolicy}
            </p>
          </section>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}

function InfoPill({
  icon: Icon,
  text
}: {
  icon: typeof Truck;
  text: string;
}) {
  return (
    <div className="rounded-2xl border border-border bg-sage-soft/55 p-4">
      <Icon className="h-4 w-4 text-sage" />
      <p className="mt-3 text-sm leading-6 text-plum/75">{text}</p>
    </div>
  );
}
