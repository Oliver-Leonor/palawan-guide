"use client";

import { useMemo, useState } from "react";
import PlaceCard from "@/components/cards/place-card";
import { touristSpots, type SpotCategory } from "@/data/places";

const CATEGORIES: Array<{ key: SpotCategory | "all"; label: string }> = [
  { key: "all", label: "All" },
  { key: "nature", label: "Nature" },
  { key: "beach", label: "Beach" },
  { key: "city", label: "City" },
  { key: "adventure", label: "Adventure" },
];

export default function SpotsPage() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<SpotCategory | "all">("all");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return touristSpots.filter((s) => {
      const matchesCategory =
        category === "all" ? true : s.category === category;
      const matchesQuery =
        !q ||
        s.name.toLowerCase().includes(q) ||
        s.shortDescription.toLowerCase().includes(q) ||
        (s.tags ?? []).some((t) => t.toLowerCase().includes(q));
      return matchesCategory && matchesQuery;
    });
  }, [query, category]);

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900 dark:bg-black dark:text-zinc-100">
      <div className="mx-auto w-full max-w-6xl px-6 py-10">
        <header className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-3xl font-semibold tracking-tight">
              Tourist spots
            </h1>
            <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
              Browse the best places around Puerto Princesa.
            </p>
          </div>

          <div className="w-full sm:w-90">
            <label className="text-xs font-medium text-zinc-600 dark:text-zinc-400">
              Search
            </label>
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Underground river, island hopping, night tour…"
              className="mt-2 w-full rounded-2xl border border-zinc-200 bg-white px-4 py-3 text-sm outline-none ring-0 transition focus:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-950 dark:focus:border-zinc-700"
            />
          </div>
        </header>

        <div className="mt-6 flex flex-wrap gap-2">
          {CATEGORIES.map((c) => {
            const active = c.key === category;
            return (
              <button
                key={c.key}
                onClick={() => setCategory(c.key)}
                className={[
                  "rounded-full px-4 py-2 text-sm font-medium transition",
                  active
                    ? "bg-zinc-900 text-white dark:bg-white dark:text-zinc-900"
                    : "border border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300 dark:hover:bg-zinc-900",
                ].join(" ")}
              >
                {c.label}
              </button>
            );
          })}
        </div>

        <section className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
          {filtered.map((s) => (
            <PlaceCard key={s.slug} place={s} href={`/spots/${s.slug}`} />
          ))}
        </section>

        {filtered.length === 0 ? (
          <div className="mt-10 rounded-3xl border border-zinc-200 bg-white p-8 text-sm text-zinc-600 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-400">
            No results. Try a different search term.
          </div>
        ) : null}
      </div>
    </div>
  );
}
