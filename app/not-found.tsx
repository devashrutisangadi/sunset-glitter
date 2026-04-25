import Link from "next/link";

export default function NotFound() {
  return (
    <main className="page-shell flex min-h-[70vh] items-center justify-center py-16">
      <div className="max-w-xl rounded-3xl border border-border bg-white p-10 text-center shadow-card">
        <p className="text-xs uppercase tracking-[0.2em] text-rose/80">
          Not found
        </p>
        <h1 className="mt-3 font-serif text-4xl text-plum">
          We couldn&apos;t find that product page
        </h1>
        <p className="mt-4 text-sm leading-6 text-plum/70">
          Product detail pages are only available for valid published items.
          Draft products stay hidden until Sunset Glitter Jewellery provides the
          final content.
        </p>
        <Link
          href="/"
          className="mt-6 inline-flex rounded-full bg-rose px-5 py-3 text-sm font-semibold text-white transition hover:bg-rose-deep"
        >
          Back to homepage
        </Link>
      </div>
    </main>
  );
}
