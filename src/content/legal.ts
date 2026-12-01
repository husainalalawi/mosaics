// OUTLINES ONLY. These are structure for a lawyer to complete, not legal text.
// Bahrain PDPL (Law 30 of 2018) and each target market's consumer and promotions law apply.
export const legalPages: Record<string, { title: string; sections: { h: string; p: string }[] }> = {
  terms: {
    title: "Terms and conditions",
    sections: [
      { h: "Who we are", p: "Legal entity name, commercial registration number and registered address in Bahrain." },
      { h: "Using this site", p: "Acceptable use, accounts, and intellectual property in the site and brand." },
      { h: "Orders and pricing", p: "How an order becomes a contract, pricing and currency, VAT, and our right to cancel orders in error." },
      { h: "Payment", p: "Accepted methods and the payment providers who process them." },
      { h: "Liability", p: "Limits of liability, product use and allergy guidance." },
      { h: "Governing law", p: "Laws of the Kingdom of Bahrain and the competent courts." },
    ],
  },
  privacy: {
    title: "Privacy policy",
    sections: [
      { h: "What we collect", p: "Contact, delivery and order details; competition entries; analytics where consented." },
      { h: "Why we use it", p: "To fulfil orders, run The Experience, provide support and, with consent, send news." },
      { h: "Who we share it with", p: "Shopify, payment providers, couriers and email providers, and where they process data." },
      { h: "Your rights", p: "Access, correction, deletion and objection under Bahrain’s Personal Data Protection Law and other applicable laws." },
      { h: "Contact", p: "How to reach us about your data." },
    ],
  },
  "shipping-returns": {
    title: "Shipping and returns",
    sections: [
      { h: "Where we ship", p: "Countries served and any restrictions on shipping fragrance (classed as dangerous goods for air freight)." },
      { h: "Delivery times and costs", p: "Bahrain, GCC and international timeframes and rates." },
      { h: "Customs and duties", p: "Who pays import duties outside Bahrain." },
      { h: "Returns", p: "Return window, condition of items, how to start a return, and refund timing." },
      { h: "Damaged or missing items", p: "How to report a problem and what we’ll do." },
    ],
  },
  "competition-rules": {
    title: "Competition rules — Drop 001",
    sections: [
      { h: "Promoter", p: "Legal entity running the competition and its address." },
      { h: "Entry period", p: "Exact opening and closing dates and times (Bahrain time)." },
      { h: "How to enter", p: "Entry mechanics, including any free route to entry required in certain markets." },
      { h: "Eligibility", p: "Age, residency and excluded persons." },
      { h: "The prize", p: "Exact prize contents, value, what is not included, and that it cannot be exchanged for cash." },
      { h: "Winner selection", p: "Draw method, independent supervision where required, notification and claim deadline." },
      { h: "Publicity and data", p: "Use of the winner’s name and image, and how entry data is handled." },
      { h: "Approvals", p: "Any permits required from Bahrain authorities, and governing law." },
    ],
  },
  cookies: {
    title: "Cookie policy",
    sections: [
      { h: "What we use", p: "Essential storage (your bag is kept in your browser), analytics and marketing cookies if added later." },
      { h: "Your choices", p: "How to accept, reject or change your cookie preferences." },
    ],
  },
};
