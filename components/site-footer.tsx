import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-white">
      <div className="page-shell grid gap-8 py-10 md:grid-cols-[1.4fr,1fr]">
        <div className="space-y-3">
          <div className="font-serif text-xl text-plum">
            <span className="text-rose">Sunset</span> Glitter Jewellery
          </div>
          <p className="max-w-xl text-sm leading-6 text-plum/70">
            Handcrafted jewellery storefront foundation built for Phase 1.
            Client-provided product content will appear here once approved and
            published.
          </p>
        </div>

        <div className="grid gap-2 text-sm text-plum/75">
          <Link href="/account" className="transition hover:text-plum">
            Account
          </Link>
          <Link href="/collections/rings" className="transition hover:text-plum">
            Shop
          </Link>
          <span>Instagram</span>
          <span>WhatsApp</span>
        </div>
      </div>
    </footer>
  );
}

