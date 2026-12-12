export const contact = {
  company: "American Polyfilm, Inc.",
  street: "15 Baldwin Drive",
  city: "Branford, CT 06405",
  country: "United States",
  phone: "+1 203 483 9797",
  phoneHref: "tel:+12034839797",
  fax: "+1 203 488 5524",
  email: "info@americanpolyfilm.com",
  emailHref: "mailto:info@americanpolyfilm.com",
  paymentPortal: "https://billpay.americanpolyfilm.com",
} as const;

/** The one primary action, worded the same everywhere. */
export const primaryCta = { label: "Send your spec", href: "/send-your-spec" } as const;

export type PageEntry = {
  href: string;
  title: string;
  /** The buyer question this page answers, straight from the sitemap. */
  question: string;
};

export const pages = {
  home: { href: "/", title: "Home", question: "Which of these suppliers will actually make my film in my quantity?" },
  industries: { href: "/industries", title: "Industries we serve", question: "Do you make TPU film for my industry?" },
  medical: { href: "/industries/medical", title: "Medical", question: "Who makes TPU film for medical devices in the US, made to order?" },
  industrial: { href: "/industries/industrial", title: "Industrial", question: "Who makes flame retardant or antistatic TPU film for industrial use?" },
  textiles: { href: "/industries/performance-textiles", title: "Performance textiles", question: "Who makes TPU film for laminating performance textiles?" },
  outdoor: { href: "/industries/athletic-and-outdoor", title: "Athletic and outdoor", question: "Who makes TPU film for performance textiles and protective garments?" },
  inflatables: { href: "/industries/inflatables-and-structures", title: "Inflatables and structures", question: "Who makes TPU film for inflatable structures?" },
  defense: { href: "/industries/military-and-defense", title: "Military and defense", question: "Who makes TPU film for defense programs in the US?" },
  films: { href: "/films", title: "Films we make to order", question: "Do you make my gauge and width, and in which end markets?" },
  matte: { href: "/films/matte-film", title: "Matte film", question: "Who makes matte TPU film?" },
  quality: { href: "/quality", title: "Quality and certification", question: "Can I defend this supplier to quality and purchasing?" },
  compare: { href: "/compare", title: "Compare suppliers", question: "What should I ask a TPU film supplier before I place an order?" },
  bigVsMto: { href: "/compare/big-converter-or-made-to-order", title: "Big converter or made to order", question: "Should I buy from a big TPU film converter or a made to order maker?" },
  argotec: { href: "/compare/argotec-alternatives", title: "Argotec alternatives", question: "What are the alternatives to Argotec for medical TPU film made to order?" },
  company: { href: "/company", title: "Company", question: "Who is behind American Polyfilm?" },
  customers: { href: "/customers", title: "Customer results", question: "Has a manufacturer like mine done this and been glad they did?" },
  spec: { href: "/send-your-spec", title: "Send your spec", question: "How do I get a quote for made to order TPU film?" },
  pricing: { href: "/pricing", title: "How we price", question: "How much does custom TPU film cost?" },
  checklist: { href: "/tpu-film-checklist", title: "The TPU film checklist", question: "What should go in a TPU film spec?" },
  minimum: { href: "/minimum-order", title: "Minimum order", question: "What is the minimum order for blown TPU film?" },
  leadTime: { href: "/lead-time", title: "Made to order lead time", question: "How fast can made to order TPU film ship?" },
  sizeFirst: { href: "/size-your-first-order", title: "Size your first order", question: "How much TPU film should I order for my first run?" },
  firstOrder: { href: "/first-order", title: "Your first order", question: "What exactly happens after I say yes, and when does the film arrive?" },
  processing: { href: "/processing-and-fabricating", title: "Processing and fabricating", question: "How do I die cut, laminate or seal TPU film?" },
  faq: { href: "/faq", title: "Questions people ask", question: "What do buyers ask before ordering TPU film?" },
  contact: { href: "/contact", title: "Contact", question: "How do I reach American Polyfilm?" },
} satisfies Record<string, PageEntry>;

export type PageKey = keyof typeof pages;

export const industryKeys = ["medical", "industrial", "textiles", "outdoor", "inflatables", "defense"] as const satisfies readonly PageKey[];

export const industryImages: Record<(typeof industryKeys)[number], { src: string; alt: string }> = {
  medical: { src: "/media/bubble-frost.webp", alt: "Clear TPU film rising through the frost line of the blown film tower" },
  industrial: { src: "/media/roller-steel.webp", alt: "Steel roller and bearing on the take off deck" },
  textiles: { src: "/media/winder.webp", alt: "Film winding onto cores at the end of the line" },
  outdoor: { src: "/media/roller-blue.webp", alt: "TPU film running over a blue roller" },
  inflatables: { src: "/media/bubble-top.webp", alt: "Looking down into the blown film bubble from the tower platform" },
  defense: { src: "/media/rolls.webp", alt: "Finished rolls of heavy gauge TPU film" },
};

export type NavGroup = {
  label: string;
  href: string;
  blurb: string;
  items: PageKey[];
};

export const nav: NavGroup[] = [
  { label: "Industries", href: "/industries", blurb: "Film for products where other materials didn't work.", items: ["medical", "industrial", "textiles", "outdoor", "inflatables", "defense"] },
  { label: "Films", href: "/films", blurb: "Made to your thickness, width, hardness and color.", items: ["films", "matte", "processing", "checklist"] },
  { label: "Quality", href: "/quality", blurb: "A supplier you can defend to quality and purchasing.", items: ["quality", "faq"] },
  { label: "Compare", href: "/compare", blurb: "The questions to ask any TPU film supplier.", items: ["compare", "bigVsMto", "argotec"] },
  { label: "Ordering", href: "/pricing", blurb: "Minimums, lead times and what happens after yes.", items: ["pricing", "minimum", "leadTime", "sizeFirst", "firstOrder"] },
  { label: "Company", href: "/company", blurb: "Family owned, and still answering the phone.", items: ["company", "customers", "contact"] },
];

export const facts = {
  thickness: { value: "1 to 40", unit: "mil", note: "25 µm to 1 mm" },
  widthBlown: { value: "100", unit: "in", note: "Blown film, about, by gauge" },
  widthFlat: { value: "36", unit: "in", note: "Flat die film, matte" },
  minimum: { value: "1,500 to 2,000", unit: "lb", note: "A standard production run" },
  samples: { value: "2", unit: "days", note: "In stock film, about two square yards" },
  hardness: { value: "70 to 95", unit: "Shore A", note: "Shore A only, no Shore D" },
} as const;

/** Breadcrumbs: Home, then the hub the page sits under. */
export function crumbs(...keys: PageKey[]) {
  return [{ label: "Home", href: "/" }, ...keys.map((k) => ({ label: pages[k].title, href: pages[k].href }))];
}
