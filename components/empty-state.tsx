import Link from "next/link";

export function EmptyState({
  title,
  description,
  ctaHref,
  ctaLabel
}: {
  title: string;
  description: string;
  ctaHref?: string;
  ctaLabel?: string;
}) {
  return (
    <div className="rounded-3xl border border-dashed border-border bg-white/75 p-8 text-center shadow-card sm:p-12">
      <h3 className="font-serif text-2xl text-plum">{title}</h3>
      <p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-plum/70">
        {description}
      </p>
      {ctaHref && ctaLabel ? (
        <Link
          href={ctaHref}
          className="mt-6 inline-flex rounded-full bg-rose px-5 py-3 text-sm font-semibold text-white transition hover:bg-rose-deep"
        >
          {ctaLabel}
        </Link>
      ) : null}
    </div>
  );
}

