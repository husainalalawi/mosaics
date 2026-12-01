import type { Drop } from "../types";

// DRAFT CONTENT: fragrance name, notes, price, story and prize details are placeholders
// written to show the layout. Replace them with final copy before launch.
export const bahrain: Drop = {
  slug: "bahrain",
  number: "001",
  destination: "Bahrain",
  status: "live",
  coordinates: [50.55, 26.07],
  islandZoom: 130,
  chapterLine: "The first destination",
  tagline: "An island of two seas.",
  intro:
    "Bahrain means “two seas”: salt water above, sweet springs rising from the seabed below. For five thousand years divers, traders and dreamers have arrived here by water. Our first drop begins on its shore.",
  theme: { accent: "#C9A266", accentSoft: "#E8D9BC", sea: "#123A44" },
  fragrance: {
    name: "Two Seas",
    shortDescription:
      "Sea salt and dried lime on warm stone, softening into jasmine and a slow trail of oud and ambergris.",
    sizeMl: 50,
    price: { amount: 38, currency: "BHD" },
    notes: {
      top: ["Sea salt", "Black lime (loomi)", "Cardamom"],
      heart: ["Arabian jasmine", "Damask rose", "Date"],
      base: ["Oud", "Ambergris", "Frankincense", "Sandalwood"],
    },
    profile: "Amber · Aquatic · Woody",
    character:
      "Bright and mineral at first, like the air on a pearling dhow at dawn. It warms through the day and settles close to the skin by evening.",
    inspiration:
      "A walk from the old harbour of Muharraq into the souq at dusk: salt on the wind, cardamom coffee being poured, jasmine sold by the string, and incense drifting from a doorway.",
    forWhom:
      "For anyone who collects places. Unisex, made to be worn from a morning on the water to a night in the city.",
    ingredients:
      "Alcohol denat., parfum (fragrance), aqua (water). Full INCI list and allergens to be confirmed by the perfumer.",
    bottle: ["50 ml / 1.7 fl oz", "Eau de parfum", "Chrome cap, amber glass and a mosaic-tiled base showing a fort, a palm and the sea", "Refill programme coming"],
  },
  story: {
    lead: "Why Bahrain first? Because it is where we began, and because few places hold so many stories in so little land.",
    sections: [
      {
        title: "The pearl coast",
        body: "Before oil, Bahrain’s fortune came from the sea. Divers worked the oyster beds for months at a time, and the merchants’ houses of Muharraq still line the Pearling Path, now a UNESCO World Heritage Site.",
      },
      {
        title: "Dilmun",
        body: "Four thousand years ago this was Dilmun, a trading hub between Mesopotamia and the Indus valley, remembered in Sumerian texts as a paradise. Its harbour and capital lie beneath Qal’at al-Bahrain.",
      },
      {
        title: "Springs beneath the sea",
        body: "Freshwater springs bubble up through the seabed around the island. Divers once filled skins with sweet water straight from the sea floor. Two waters, one island: the idea at the heart of this scent.",
      },
      {
        title: "The Tree of Life",
        body: "Alone in the southern desert, a mesquite tree has stood for over four hundred years with no visible source of water. Nobody is quite sure how. We like that.",
      },
    ],
  },
  landmarks: [
    { name: "Qal’at al-Bahrain", coords: [50.5205, 26.2335], note: "Dilmun’s ancient harbour", label: { side: "left", dy: -22 } },
    { name: "Bab Al Bahrain", coords: [50.5745, 26.2357], note: "Gateway to the souq", label: { side: "right", dy: 30 } },
    { name: "Pearling Path", coords: [50.6136, 26.2569], note: "Muharraq", label: { side: "right", dy: -18 } },
    { name: "Tree of Life", coords: [50.6086, 25.9944], note: "Four centuries in the desert", label: { side: "right" } },
  ],
  experience: {
    headline: "Win the journey that inspired the scent.",
    summary:
      "Every bottle of Drop 001 is a ticket. One customer will travel to Bahrain and live the story behind the fragrance.",
    prize: [
      "Return flights for two to Bahrain",
      "Four nights in a heritage stay in Muharraq",
      "A private pearl-diving trip off the north coast",
      "A guided evening along the Pearling Path and through the souq",
      "A visit to the perfumer’s atelier to blend your own scent",
    ],
    howItWorks: [
      "Buy a bottle of Drop 001 during the drop window.",
      "Each bottle comes with a unique entry code on the card inside the box.",
      "Register your code on this page to confirm your entry.",
      "The winner is drawn at random when the drop closes and contacted by email.",
    ],
    imagery: [
      { title: "Dawn on the water", body: "Leave from the old harbour on a traditional dhow before the heat of the day." },
      { title: "Beneath the surface", body: "Dive the oyster beds with a guide whose family has pearled for generations." },
      { title: "The souq at dusk", body: "Coffee, cardamom, jasmine and gold, with the story of the scent all around you." },
    ],
    eligibility: [
      "Open to customers aged 18 and over.",
      "Available to residents of countries Mosaics ships to.",
      "One entry per bottle purchased.",
      "Mosaics employees and their families are not eligible.",
    ],
    keyDates: [
      { label: "Drop opens", value: "To be announced" },
      { label: "Entries close", value: "To be announced" },
      { label: "Winner announced", value: "To be announced" },
    ],
    faqs: [
      { q: "Do I need to buy a bottle to enter?", a: "The entry mechanics are being reviewed for compliance with Bahrain law and the laws of each market we ship to. Final rules will be published here before the drop opens." },
      { q: "Can I enter more than once?", a: "Yes. Each bottle includes its own entry code." },
      { q: "When will the trip take place?", a: "Travel dates are agreed with the winner within twelve months of the draw." },
    ],
  },
  draft: true,
};
