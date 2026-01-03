import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { restaurants, formatPriceLevel } from "@/data/places";

type Props = { params: Promise<{ slug: string }> };

export default async function RestaurantDetailPage({ params }: Props) {
  const { slug } = await params;

  const r = restaurants.find((x) => x.slug === slug);
  if (!r) return notFound();

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900 dark:bg-black dark:text-zinc-100">
      <div className="mx-auto w-full max-w-4xl px-6 py-10">
        <Link
          href="/restaurants"
          className="text-sm font-medium text-zinc-700 hover:text-zinc-900 dark:text-zinc-300 dark:hover:text-zinc-100"
        >
          ← Back to restaurants
        </Link>

        <div className="mt-6 overflow-hidden rounded-[2.5rem] border border-zinc-200 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
          <div className="relative aspect-video w-full overflow-hidden">
            <div className="pointer-events-none absolute inset-0 z-10 bg-linear-to-t from-black/70 via-black/20 to-transparent" />
            <div className="pointer-events-none absolute -left-24 -top-24 z-10 h-64 w-64 rounded-full bg-emerald-200/35 blur-3xl dark:bg-emerald-500/10" />
            <div className="pointer-events-none absolute -right-24 -bottom-24 z-10 h-64 w-64 rounded-full bg-sky-200/35 blur-3xl dark:bg-sky-500/10" />

            <Image
              src={r.image.src}
              alt={r.image.alt}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 896px"
              className="object-cover"
            />

            <div className="absolute left-6 top-6 z-20 inline-flex items-center gap-2 rounded-full bg-white/90 px-3 py-1 text-xs font-medium text-zinc-800 backdrop-blur dark:bg-zinc-950/80 dark:text-zinc-100">
              <span>Restaurant · {r.category.toUpperCase()}</span>
              {r.priceLevel ? (
                <span className="rounded-full border border-black/10 bg-white/60 px-2 py-0.5 text-[11px] text-zinc-800 dark:border-white/10 dark:bg-white/10 dark:text-zinc-100">
                  {formatPriceLevel(r.priceLevel)}
                </span>
              ) : null}
            </div>

            <div className="absolute bottom-6 left-6 right-6 z-20">
              <p className="text-xs font-medium text-white/80">
                {r.locationLabel}
              </p>
              <h1 className="mt-2 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                {r.name}
              </h1>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-white/80">
                {r.shortDescription}
              </p>
            </div>
          </div>

          <div className="p-8">
            {r.mustTry?.length ? (
              <div className="rounded-2xl border border-zinc-200 bg-zinc-50 p-5 text-sm dark:border-zinc-800 dark:bg-zinc-900">
                <p className="font-medium">Must try</p>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-zinc-600 dark:text-zinc-400">
                  {r.mustTry.map((m) => (
                    <li key={m}>{m}</li>
                  ))}
                </ul>
              </div>
            ) : null}

            {r.tags?.length ? (
              <div className="mt-6 flex flex-wrap gap-2">
                {r.tags.map((t) => (
                  <span
                    key={t}
                    className="inline-flex items-center rounded-full border border-zinc-200 bg-white px-3 py-1 text-xs text-zinc-600 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-400"
                  >
                    {t}
                  </span>
                ))}
              </div>
            ) : null}

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              {r.googleMapsUrl ? (
                <a
                  href={r.googleMapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-12 items-center justify-center rounded-full bg-zinc-900 px-6 text-sm font-medium text-white transition hover:bg-zinc-800 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-200"
                >
                  Open in Google Maps
                </a>
              ) : null}

              <Link
                href="/spots"
                className="inline-flex h-12 items-center justify-center rounded-full border border-zinc-200 bg-white px-6 text-sm font-medium text-zinc-900 transition hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 dark:hover:bg-zinc-900"
              >
                Explore spots
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
