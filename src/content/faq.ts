import type { Faq } from "./types";

// DRAFT: confirm every answer (especially shipping times, returns and payments) before launch.
export const faqGroups: { title: string; items: Faq[] }[] = [
  {
    title: "The fragrance",
    items: [
      { q: "What concentration are Mosaics fragrances?", a: "Every drop is an eau de parfum, made to last through the day." },
      { q: "Are the fragrances unisex?", a: "Yes. Each scent is made for a place, not a person." },
      { q: "Will a drop ever come back?", a: "Drops are limited runs. Once a destination closes it joins The Atlas, and we may revisit it as a special release." },
    ],
  },
  {
    title: "Orders and payment",
    items: [
      { q: "Which payment methods do you accept?", a: "BenefitPay, Bahraini debit cards, Visa, Mastercard and Apple Pay. All options are shown at checkout." },
      { q: "Can I change or cancel my order?", a: "Contact us within 2 hours of ordering and we’ll do our best before it ships." },
    ],
  },
  {
    title: "Shipping and returns",
    items: [
      { q: "Where do you ship?", a: "We ship from Bahrain to the GCC and selected international destinations. Available countries are listed at checkout." },
      { q: "How do I track my order?", a: "You’ll receive a tracking link by email when your order ships. You can also use Track an order." },
      { q: "What is your returns policy?", a: "Unopened bottles can be returned within 14 days of delivery. See Shipping and returns for details." },
    ],
  },
  {
    title: "The Experience",
    items: [
      { q: "How do I enter?", a: "Each bottle includes an entry code. Register it on The Experience page." },
      { q: "Who is eligible?", a: "Eligibility is set out in the competition rules for each drop." },
    ],
  },
];
