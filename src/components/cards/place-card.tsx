import Image from "next/image";
import Link from "next/link";
import type { BasePlace } from "@/data/places";
import { formatPriceLevel } from "@/data/places";

type Props = {
  place: BasePlace;
  href: string;
};

export default function PlaceCard({ place, href }: Props) {
  return (
    <Link
      href={href}
      className="group relative overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-950"
    >
      {/* Image area (consistent ratio) */}
      <div className="relative aspect-16/10 w-full overflow-hidden">
        {/* Minimal tropical overlay */}
        <div className="pointer-events-none absolute inset-0 z-10 bg-linear-to-t from-black/50 via-black/10 to-transparent opacity-60 transition group-hover:opacity-70" />
        <div className="pointer-events-none absolute -left-16 -top-16 z-10 h-40 w-40 rounded-full bg-emerald-200/35 blur-3xl dark:bg-emerald-500/10" />
        <div className="pointer-events-none absolute -right-16 -bottom-16 z-10 h-40 w-40 rounded-full bg-sky-200/35 blur-3xl dark:bg-sky-500/10" />

        <Image
          src={place.image.src}
          alt={place.image.alt}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition duration-500 group-hover:scale-[1.03]"
          priority={false}
        />

        {/* Top-left chip */}
        <div className="absolute left-4 top-4 z-20 inline-flex items-center rounded-full bg-white/90 px-3 py-1 text-xs font-medium text-zinc-800 backdrop-blur dark:bg-zinc-950/80 dark:text-zinc-100">
          {place.kind === "spot" ? "Tourist spot" : "Restaurant"}
        </div>

        {/* Bottom text */}
        <div className="absolute bottom-4 left-4 right-4 z-20">
          <p className="text-xs font-medium text-white/80">
            {place.locationLabel}
          </p>
          <h3 className="mt-1 text-lg font-semibold tracking-tight text-white">
            {place.name}
          </h3>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <p className="text-sm leading-6 text-zinc-600 dark:text-zinc-400">
          {place.shortDescription}
        </p>

        <div className="mt-4 flex flex-wrap items-center gap-2">
          {place.priceLevel ? (
            <span className="inline-flex items-center rounded-full border border-zinc-200 bg-white px-3 py-1 text-xs font-medium text-zinc-700 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300">
              {formatPriceLevel(place.priceLevel)}
            </span>
          ) : null}

          {place.tags?.slice(0, 2).map((t) => (
            <span
              key={t}
              className="inline-flex items-center rounded-full border border-zinc-200 bg-white px-3 py-1 text-xs text-zinc-600 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-400"
            >
              {t}
            </span>
          ))}

          <span className="ml-auto inline-flex items-center text-xs font-medium text-zinc-500 transition group-hover:text-zinc-800 dark:text-zinc-400 dark:group-hover:text-zinc-200">
            View →
          </span>
        </div>
      </div>
    </Link>
  );
}
