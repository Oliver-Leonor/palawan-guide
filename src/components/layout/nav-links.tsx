"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function NavLinks() {
  const pathname = usePathname();
  const isSpots = pathname.startsWith("/spots");
  const isRestaurants = pathname.startsWith("/restaurants");

  const base =
    "inline-flex h-10 items-center justify-center rounded-full px-4 text-sm font-semibold transition focus:outline-none focus:ring-2 focus:ring-emerald-400/40";
  const inactive =
    "border border-zinc-200 bg-white text-zinc-900 hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 dark:hover:bg-zinc-900";
  const active =
    "bg-zinc-900 text-white shadow-sm hover:bg-zinc-800 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-200";

  return (
    <div className="flex items-center gap-2">
      <Link href="/spots" className={`${base} ${isSpots ? active : inactive}`}>
        Spots
      </Link>
      <Link
        href="/restaurants"
        className={`${base} ${isRestaurants ? active : inactive}`}
      >
        Restaurants
      </Link>
    </div>
  );
}
