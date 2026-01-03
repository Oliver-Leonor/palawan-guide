import Link from "next/link";
import Image from "next/image";

type FeaturedCardProps = {
  title: string;
  subtitle: string;
  tag: string;
  href: string;
  bgImage: string;
};

function FeaturedCard({
  title,
  subtitle,
  tag,
  href,
  bgImage,
}: FeaturedCardProps) {
  return (
    <Link
      href={href}
      className="group relative overflow-hidden rounded-3xl border border-zinc-200 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-zinc-800"
    >
      {/* Background image */}
      <div className="absolute inset-0">
        <Image
          src={bgImage}
          alt={title}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover opacity-0 transition duration-500 group-hover:opacity-100"
        />
        {/* Overlay */}
        <div className="absolute inset-0 transition duration-500 bg-linear-to-br from-white/90 via-white/70 to-white/50 group-hover:from-black/60 group-hover:via-black/40 group-hover:to-black/20 dark:from-black/80 dark:via-black/60 dark:to-black/40" />
      </div>

      {/* Subtle tropical glow */}
      <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-emerald-200/30 blur-3xl dark:bg-emerald-500/10" />
      <div className="pointer-events-none absolute -left-16 -bottom-16 h-40 w-40 rounded-full bg-sky-200/30 blur-3xl dark:bg-sky-500/10" />

      {/* Content */}
      <div className="relative p-6">
        <p className="inline-flex items-center rounded-full border border-zinc-200 bg-white/80 px-3 py-1 text-xs font-medium text-zinc-700 backdrop-blur dark:border-zinc-800 dark:bg-zinc-950/70 dark:text-zinc-300">
          {tag}
        </p>

        <h3
          className="mt-3 text-lg font-semibold tracking-tight
  text-zinc-900 transition duration-300
  group-hover:text-white group-hover:font-bold
  dark:text-zinc-100"
        >
          {title}
        </h3>

        <p
          className="mt-2 text-sm leading-6
  text-zinc-600 transition duration-300
  group-hover:text-white/90
  dark:text-zinc-400"
        >
          {subtitle}
        </p>
        <span
          className="mt-4 inline-flex items-center text-xs font-medium
  text-zinc-600 transition duration-300
  group-hover:text-white group-hover:translate-x-1
  dark:text-zinc-400"
        >
          Explore →
        </span>
      </div>
    </Link>
  );
}

export default function Home() {
  return (
    <div className="mx-auto w-full max-w-6xl px-6 pb-20 pt-12">
      {/* Hero */}
      <section className="relative overflow-hidden rounded-[2.5rem] border border-zinc-200 shadow-sm dark:border-zinc-800">
        {/* Background image */}
        <div className="absolute inset-0">
          <Image
            src="/images/palawan.jpg"
            alt="Palawan island scenery"
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 1200px"
            className="object-cover"
          />
          {/* Overlay */}
          <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/30 to-black/10" />
          <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-emerald-300/30 blur-3xl" />
          <div className="pointer-events-none absolute -right-24 -bottom-24 h-72 w-72 rounded-full bg-sky-300/30 blur-3xl" />
        </div>

        {/* Content */}
        <div className="relative px-8 py-16 sm:py-20">
          <p className="inline-flex items-center gap-2 rounded-full bg-white/90 px-4 py-2 text-xs font-medium text-zinc-800 backdrop-blur">
            <span className="inline-block h-2 w-2 rounded-full bg-amber-400" />
            Minimal Tropical · curated local picks
          </p>

          <h1 className="mt-6 max-w-2xl text-4xl font-semibold leading-[1.15] tracking-tight text-white sm:text-5xl">
            Discover Puerto Princesa—beautiful spots and good food, in one clean
            guide.
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-7 text-white/85">
            A simple, island-friendly directory. Browse tourist spots, find
            restaurants, and keep your favorites for the next trip.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/spots"
              className="inline-flex h-12 items-center justify-center rounded-full bg-white px-6 text-sm font-medium text-zinc-900 transition hover:bg-zinc-100"
            >
              Explore tourist spots
            </Link>
            <Link
              href="/restaurants"
              className="inline-flex h-12 items-center justify-center rounded-full border border-white/40 bg-white/10 px-6 text-sm font-medium text-white backdrop-blur transition hover:bg-white/20"
            >
              Find restaurants
            </Link>
          </div>
        </div>
      </section>

      {/* Featured */}
      <section className="mt-12">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="text-xl font-semibold tracking-tight">
              Featured picks
            </h2>
            <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
              Start here—then browse the full lists.
            </p>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
          <FeaturedCard
            tag="Nature"
            title="Underground River"
            subtitle="The must-see classic—iconic cave river experience."
            href="/spots/puerto-princesa-underground-river"
            bgImage="/images/nature.jpg"
          />

          <FeaturedCard
            tag="Beach"
            title="Honda Bay"
            subtitle="Island hopping, clear water, and an easy day trip."
            href="/spots/honda-bay"
            bgImage="/images/beach.jpg"
          />

          <FeaturedCard
            tag="Food"
            title="Ka Inato"
            subtitle="Local favorite for grilled chicken and Filipino comfort food."
            href="/restaurants/ka-inato"
            bgImage="/images/food.jpg"
          />
        </div>
      </section>

      <footer className="mt-14 border-t border-zinc-200 pt-8 text-sm text-zinc-600 dark:border-zinc-800 dark:text-zinc-400">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Puerto Princesa Guide</p>
          <p className="text-zinc-500">
            Built with Next.js + Tailwind · Theme: Minimal Tropical
          </p>
        </div>
      </footer>
    </div>
  );
}
