export type PlaceKind = "spot" | "restaurant";

export type SpotCategory = "nature" | "beach" | "city" | "adventure";
export type FoodCategory =
  | "seafood"
  | "filipino"
  | "cafe"
  | "budget"
  | "date-night";

export type BasePlace = {
  kind: PlaceKind;
  slug: string;
  name: string;
  shortDescription: string;
  locationLabel: string; // e.g. "Puerto Princesa"
  image: {
    src: string;
    alt: string;
  };
  priceLevel?: 1 | 2 | 3; // 1=budget, 3=upscale
  googleMapsUrl?: string;
  tags?: string[];
};

export type TouristSpot = BasePlace & {
  kind: "spot";
  category: SpotCategory;
  bestTimeToVisit?: string;
};

export type Restaurant = BasePlace & {
  kind: "restaurant";
  category: FoodCategory;
  mustTry?: string[];
};

export const touristSpots: TouristSpot[] = [
  {
    kind: "spot",
    slug: "puerto-princesa-underground-river",
    name: "Puerto Princesa Underground River",
    shortDescription:
      "Iconic cave river tour—Puerto Princesa’s signature experience.",
    locationLabel: "Puerto Princesa",
    category: "nature",
    image: {
      src: "/images/underground-river.jpg",
      alt: "Puerto Princesa Underground River",
    },
    tags: ["UNESCO", "Boat tour"],
    bestTimeToVisit: "Dry season; morning tours are usually smoother.",
    googleMapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Puerto%20Princesa%20Underground%20River",
  },
  {
    kind: "spot",
    slug: "honda-bay",
    name: "Honda Bay",
    shortDescription:
      "Easy island-hopping day trip with clear water and beaches.",
    locationLabel: "Puerto Princesa",
    category: "beach",
    image: { src: "/images/honda-bay.jpg", alt: "Honda Bay" },
    tags: ["Island hopping", "Snorkeling"],
    bestTimeToVisit: "Morning to early afternoon for calmer seas.",
    googleMapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Honda%20Bay%20Puerto%20Princesa",
  },
  {
    kind: "spot",
    slug: "baker-s-hill",
    name: "Baker’s Hill",
    shortDescription:
      "A chill stop for pastries, photos, and a quick family-friendly walk.",
    locationLabel: "Puerto Princesa",
    category: "city",
    image: { src: "/images/bakers-hill.jpg", alt: "Baker’s Hill" },
    tags: ["Snacks", "Photo spot"],
    googleMapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Baker%27s%20Hill%20Puerto%20Princesa",
  },
  {
    kind: "spot",
    slug: "firefly-watching",
    name: "Firefly Watching (Iwahig River)",
    shortDescription:
      "A calm night river ride with glowing mangroves—super memorable.",
    locationLabel: "Puerto Princesa",
    category: "adventure",
    image: { src: "/images/firefly.jpg", alt: "Firefly watching" },
    tags: ["Night activity", "River cruise"],
    bestTimeToVisit: "Evening (tours start after sunset).",
    googleMapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Iwahig%20River%20Firefly%20Watching",
  },
];

export const restaurants: Restaurant[] = [
  {
    kind: "restaurant",
    slug: "ka-inato",
    name: "Ka Inato",
    shortDescription:
      "Local favorite for grilled chicken and Filipino comfort food.",
    locationLabel: "Puerto Princesa",
    category: "filipino",
    image: { src: "/images/ka-inato.jpg", alt: "Ka Inato" },
    priceLevel: 1,
    mustTry: ["Chicken inasal", "Grilled liempo"],
    tags: ["Local favorite", "Comfort food"],
    googleMapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Ka%20Inato%20Puerto%20Princesa",
  },
  {
    kind: "restaurant",
    slug: "badjao-seafront",
    name: "Badjao Seafront Restaurant",
    shortDescription:
      "Seafood spot with a scenic boardwalk vibe—great for sunset dinners.",
    locationLabel: "Puerto Princesa",
    category: "seafood",
    image: { src: "/images/badjao.jpg", alt: "Badjao Seafront Restaurant" },
    priceLevel: 2,
    mustTry: ["Grilled seafood platter", "Butter garlic shrimp"],
    tags: ["Sunset", "Seafood"],
    googleMapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Badjao%20Seafront%20Restaurant%20Puerto%20Princesa",
  },
  {
    kind: "restaurant",
    slug: "kinabuchs",
    name: "Kinabuchs Grill & Bar",
    shortDescription:
      "Lively spot—classic Palawan eats with a fun night atmosphere.",
    locationLabel: "Puerto Princesa",
    category: "filipino",
    image: { src: "/images/kinabuchs.jpg", alt: "Kinabuchs Grill & Bar" },
    priceLevel: 2,
    mustTry: ["Tamilok (for the brave)", "Grilled dishes"],
    tags: ["Lively", "Local dishes"],
    googleMapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Kinabuchs%20Puerto%20Princesa",
  },
  {
    kind: "restaurant",
    slug: "taguans-coffee",
    name: "Taguan’s Coffee",
    shortDescription: "Cozy café for a quiet reset—coffee + light bites.",
    locationLabel: "Puerto Princesa",
    category: "cafe",
    image: { src: "/images/taguans.jpg", alt: "Taguan’s Coffee" },
    priceLevel: 1,
    tags: ["Quiet", "Work-friendly"],
    googleMapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Taguan%27s%20Coffee%20Puerto%20Princesa",
  },
];

export function formatPriceLevel(level?: 1 | 2 | 3) {
  if (!level) return "—";
  return "₱".repeat(level);
}
