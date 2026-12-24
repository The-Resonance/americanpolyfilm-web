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
export const primaryCta = { label: "Start your project", href: "/send-your-spec" } as const;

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
  quality: { href: "/quality", title: "Quality and certification", question: "Can I defend this supplier to quality and purchasing?" },
  compare: { href: "/compare", title: "Compare suppliers", question: "What should I ask a TPU film supplier before I place an order?" },
  company: { href: "/company", title: "Company", question: "Who is behind American Polyfilm?" },
  customers: { href: "/customers", title: "Customer results", question: "Has a manufacturer like mine done this and been glad they did?" },
  howToOrder: { href: "/how-to-order", title: "How to order", question: "How do I order made to order TPU film, and what affects the price?" },
  spec: { href: "/send-your-spec", title: "Start your project", question: "How do I get a quote for made to order TPU film?" },
  checklist: { href: "/tpu-film-checklist", title: "The TPU film checklist", question: "What should go in a TPU film spec?" },
  processing: { href: "/processing-and-fabricating", title: "Processing and fabricating", question: "How do I die cut, laminate or seal TPU film?" },
  faq: { href: "/faq", title: "Questions people ask", question: "What do buyers ask before ordering TPU film?" },
  contact: { href: "/contact", title: "Contact", question: "How do I reach American Polyfilm?" },
  resources: { href: "/resources", title: "Resources", question: "What should I know before I order TPU film?" },
  filmFinder: { href: "/resources/film-finder", title: "Film finder", question: "Which TPU film fits my product?" },
  tpuVsOther: { href: "/resources/tpu-vs-other-films", title: "TPU vs other films", question: "Should my product use TPU film, or PVC, silicone or polyethylene?" },
  glossary: { href: "/resources/tpu-film-glossary", title: "TPU film glossary", question: "What do mil, Shore A, MVTR and the rest mean?" },
} satisfies Record<string, PageEntry>;

export type PageKey = keyof typeof pages;

/**
 * The line under each industry in the menus: that industry page's own headline
 * (John: the menu should match the copy on each industry page, not filler).
 * Other pages show their sitemap question. Change it here when a headline changes.
 */
export const menuLine: Partial<Record<PageKey, string>> = {
  medical: "Medical TPU film, made in the U.S. to your spec.",
  industrial: "Tough TPU films ready for whatever you throw at them.",
  textiles: "TPU film for laminating and bonding fabric.",
  outdoor: "TPU film for gear that gets worn hard.",
  inflatables: "TPU film for inflatables. Start with what's inside.",
  defense: "U.S. made TPU film for defense programs.",
  filmFinder: "Which TPU film is best for me?",
};

export const industryKeys = ["medical", "industrial", "textiles", "outdoor", "inflatables", "defense"] as const satisfies readonly PageKey[];

export const industryImages: Record<(typeof industryKeys)[number], { src: string; alt: string }> = {
  medical: { src: "/media/bubble-top.webp", alt: "Looking down into the blown film bubble from the tower platform" },
  industrial: { src: "/media/roller-steel.webp", alt: "Steel roller and bearing on the take off deck" },
  textiles: { src: "/media/winder.webp", alt: "Film winding onto cores at the end of the line" },
  outdoor: { src: "/media/roller-blue.webp", alt: "TPU film running over a blue roller" },
  inflatables: { src: "/media/bubble-die.webp", alt: "The blown film bubble rising off the die, held up by air" },
  defense: { src: "/media/rolls-crop.webp", alt: "Finished rolls of heavy gauge TPU film" },
};

export type NavGroup = {
  label: string;
  href: string;
  blurb: string;
  items: PageKey[];
  /** Show only the page titles, no line under each (John: Company menu). */
  titlesOnly?: boolean;
};

export const nav: NavGroup[] = [
  { label: "Industries", href: "/industries", blurb: "Film for products where other materials didn't work.", items: ["medical", "industrial", "textiles", "outdoor", "inflatables", "defense"] },
  { label: "Films", href: "/films", blurb: "Made to your thickness, width, hardness and color.", items: ["films", "processing"] },
  { label: "Ordering", href: "/how-to-order", blurb: "Pricing, minimums, lead times and what happens after yes.", items: ["howToOrder", "spec"] },
  // Dec 23 (John and Lizzie): fewer, meatier pages. Big converter folds into Compare; Argotec, the supplier
  // packet, the second source guide and the pilot planner are gone. Six items, three per row, like Industries.
  { label: "Resources", href: "/resources", blurb: "Free tools and guides to help you bring your project to life", items: ["compare", "filmFinder", "tpuVsOther", "glossary", "checklist", "faq"] },
  { label: "Company", href: "/company", blurb: "Family owned, and still answering the phone.", items: ["company", "quality", "customers", "contact"], titlesOnly: true },
];

export const facts = {
  thickness: { value: "1 to 40", unit: "mil", note: "25 µm to 1 mm" },
  widthBlown: { value: "100", unit: "in", note: "Blown film, about, by gauge" },
  widthFlat: { value: "30", unit: "in", note: "Flat die film, matte" },
  minimum: { value: "1,500 to 2,000", unit: "lb", note: "A standard production run" },
  samples: { value: "2", unit: "days", note: "In-stock film, about two square yards" },
  hardness: { value: "70 to 95", unit: "Shore A", note: "On the Shore hardness scale" },
} as const;

/** Breadcrumbs: Home, then the hub the page sits under. */
export function crumbs(...keys: PageKey[]) {
  return [{ label: "Home", href: "/" }, ...keys.map((k) => ({ label: pages[k].title, href: pages[k].href }))];
}

/**
 * Social profiles shown as tiles in the footer.
 * [CONFIRM] APi's real profile URLs are not in the docs yet. Each one points at
 * "#" until the client sends the link; replace the href and it goes live.
 */
export const socials = [
  { label: "LinkedIn", href: "#" },
  { label: "YouTube", href: "#" },
  { label: "Instagram", href: "#" },
] as const;
