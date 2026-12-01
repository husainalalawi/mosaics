export type LonLat = [number, number];

export type Landmark = {
  name: string;
  coords: LonLat;
  note: string;
  /** Where the label sits in the island view: which side, and how far up (-) or down (+) in px. */
  label?: { side: "left" | "right"; dy?: number };
};

export type StorySection = { title: string; body: string };
export type Faq = { q: string; a: string };

export type Drop = {
  slug: string;
  /** Zero-padded drop number, e.g. "001". */
  number: string;
  destination: string;
  status: "live" | "upcoming" | "archived";
  /** Camera target for the landing journey. */
  coordinates: LonLat;
  /** How far the landing camera zooms in to frame the destination (globe radius multiplier). */
  islandZoom: number;
  /** Shown while flying in, e.g. "The first destination". */
  chapterLine: string;
  tagline: string;
  intro: string;
  theme: { accent: string; accentSoft: string; sea: string };
  fragrance: {
    name: string;
    shortDescription: string;
    sizeMl: number;
    price: { amount: number; currency: string };
    notes: { top: string[]; heart: string[]; base: string[] };
    profile: string;
    character: string;
    inspiration: string;
    forWhom: string;
    ingredients: string;
    bottle: string[];
  };
  story: { lead: string; sections: StorySection[] };
  landmarks: Landmark[];
  experience: {
    headline: string;
    summary: string;
    prize: string[];
    howItWorks: string[];
    imagery: StorySection[];
    eligibility: string[];
    keyDates: { label: string; value: string }[];
    faqs: Faq[];
  };
  /** Shopify Storefront variant GID for this drop's product, e.g. gid://shopify/ProductVariant/123. */
  shopifyVariantId?: string;
  /** True while copy, prices and prize details are placeholders. */
  draft: boolean;
};
