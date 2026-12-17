// The one list of pages, taken from the American Polyfilm site as built. The index, the
// site nav, the footer and the Site IA page all read from here, so they can't drift apart.
// template: the page type it is built from. Each template gets one wireframe, on its most
// important page (example: true). The other pages of that template follow it.

export type Template =
  | "Homepage"
  | "Hub"
  | "Industry"
  | "Film"
  | "Answer"
  | "Tool"
  | "Trust"
  | "Conversion";

export type Page = {
  nav: string;
  label: string;
  path: string;
  template: Template;
  example?: boolean;
  status?: "draft";
  question: string;
};

// Agreed with John (Dec 17), not built yet. Shown on the Site IA page only, so the shared sitemap
// is complete without these reaching the nav, the footer or the page index.
export type Planned = { nav: string; label: string; path: string; note: string };
export const PLANNED: Planned[] = [
  { nav: "Resources", label: "Blog", path: "/blog", note: "Index of articles" },
  { nav: "Resources", label: "Blog article", path: "/blog/[article]", note: "Article template" },
  { nav: "Resources", label: "PPE film checklist", path: "/resources/ppe-film-checklist", note: "Confirm it differs from the spec checklist" },
  { nav: "Company", label: "Customer story", path: "/customers/[story]", note: "One page per approved story" },
  { nav: "Goal", label: "Thank you: project sent", path: "/send-your-spec/thank-you", note: "After Start your project" },
  { nav: "Goal", label: "Thank you: checklist", path: "/tpu-film-checklist/thank-you", note: "After the checklist download" },
  { nav: "Footer", label: "Privacy policy", path: "/privacy", note: "Legal" },
  { nav: "Footer", label: "Terms of use", path: "/terms", note: "Legal" },
  { nav: "Footer", label: "Terms of sale", path: "/terms-of-sale", note: "Legal" },
];

export const PAGES: Page[] = [
  { nav: "Home", label: "Homepage", path: "/", template: "Homepage", example: true, status: "draft", question: "Which of these suppliers will actually make my film in my quantity?" },

  { nav: "Industries", label: "Industries we serve", path: "/industries", template: "Hub", example: true, question: "Do you make TPU film for my industry?" },
  { nav: "Industries", label: "Medical", path: "/industries/medical", template: "Industry", example: true, question: "Who makes TPU film for medical devices in the US, made to order?" },
  { nav: "Industries", label: "Industrial", path: "/industries/industrial", template: "Industry", question: "Who makes flame retardant or antistatic TPU film for industrial use?" },
  { nav: "Industries", label: "Performance textiles", path: "/industries/performance-textiles", template: "Industry", question: "Who makes TPU film for laminating performance textiles?" },
  { nav: "Industries", label: "Athletic and outdoor", path: "/industries/athletic-and-outdoor", template: "Industry", question: "Who makes TPU film for performance textiles and protective garments?" },
  { nav: "Industries", label: "Inflatables and structures", path: "/industries/inflatables-and-structures", template: "Industry", question: "Who makes TPU film for inflatable structures?" },
  { nav: "Industries", label: "Military and defense", path: "/industries/military-and-defense", template: "Industry", question: "Who makes TPU film for defense programs in the US?" },

  { nav: "Films", label: "Films we make to order", path: "/films", template: "Film", example: true, question: "Do you make my gauge and width, and in which end markets?" },
  { nav: "Films", label: "Matte film", path: "/films/matte-film", template: "Film", question: "Who makes matte TPU film?" },
  { nav: "Films", label: "Processing and fabricating", path: "/processing-and-fabricating", template: "Answer", question: "How do I die cut, laminate or seal TPU film?" },

  { nav: "Resources", label: "Compare suppliers", path: "/compare", template: "Hub", question: "What should I ask a TPU film supplier before I place an order?" },
  { nav: "Resources", label: "Big converter or made to order", path: "/compare/big-converter-or-made-to-order", template: "Answer", example: true, question: "Should I buy from a big TPU film converter or a made to order maker?" },
  { nav: "Resources", label: "Argotec alternatives", path: "/compare/argotec-alternatives", template: "Answer", question: "What are the alternatives to Argotec for medical TPU film made to order?" },

  { nav: "Ordering", label: "How we price", path: "/pricing", template: "Answer", question: "How much does custom TPU film cost?" },
  { nav: "Ordering", label: "Minimum order", path: "/minimum-order", template: "Answer", question: "What is the minimum order for blown TPU film?" },
  { nav: "Ordering", label: "Made to order lead time", path: "/lead-time", template: "Answer", question: "How fast can made to order TPU film ship?" },
  { nav: "Ordering", label: "Size your first order", path: "/size-your-first-order", template: "Tool", question: "How much TPU film should I order for my first run?" },
  { nav: "Ordering", label: "Your first order", path: "/first-order", template: "Answer", question: "What exactly happens after I say yes, and when does the film arrive?" },

  { nav: "Resources", label: "Resources", path: "/resources", template: "Hub", question: "What should I know before I order TPU film?" },
  { nav: "Resources", label: "Film finder", path: "/resources/film-finder", template: "Tool", example: true, question: "Which TPU film fits my product?" },
  { nav: "Resources", label: "Supplier packet", path: "/resources/supplier-packet", template: "Tool", question: "What will my quality team ask a new film supplier for?" },
  { nav: "Resources", label: "The TPU film checklist", path: "/tpu-film-checklist", template: "Tool", question: "What should go in a TPU film spec?" },
  { nav: "Resources", label: "Pilot run planner", path: "/resources/pilot-run-planner", template: "Tool", question: "How much film does my pilot run need?" },
  { nav: "Resources", label: "TPU vs other films", path: "/resources/tpu-vs-other-films", template: "Answer", question: "Should my product use TPU film, or PVC, silicone or polyethylene?" },
  { nav: "Resources", label: "Qualify a second source", path: "/resources/second-source-guide", template: "Answer", question: "How do I qualify a second TPU film supplier without stopping production?" },
  { nav: "Resources", label: "TPU film glossary", path: "/resources/tpu-film-glossary", template: "Answer", question: "What do mil, Shore A, MVTR and the rest mean?" },
  { nav: "Resources", label: "Questions people ask", path: "/faq", template: "Answer", question: "What do buyers ask before ordering TPU film?" },

  { nav: "Company", label: "Company", path: "/company", template: "Trust", question: "Who is behind American Polyfilm?" },
  { nav: "Company", label: "Quality and certification", path: "/quality", template: "Trust", example: true, question: "Can I defend this supplier to quality and purchasing?" },
  { nav: "Company", label: "Customer results", path: "/customers", template: "Trust", question: "Has a manufacturer like mine done this and been glad they did?" },
  { nav: "Company", label: "Contact", path: "/contact", template: "Conversion", question: "How do I reach American Polyfilm?" },

  { nav: "Start your project", label: "Start your project", path: "/send-your-spec", template: "Conversion", example: true, question: "How do I get a quote for made to order TPU film?" },
];

export const MENUS = ["Industries", "Films", "Ordering", "Resources", "Company"];

export const TEMPLATES: { name: Template; what: string }[] = [
  { name: "Homepage", what: "The front door. Says what we make, for whom, and the one next step." },
  { name: "Hub", what: "Lists the pages under a menu and sends each visitor to the one that fits." },
  { name: "Industry", what: "One end market: what the film does there, where it goes, proof, ask." },
  { name: "Film", what: "What we can make: gauge, width, hardness, grades and finishes." },
  { name: "Answer", what: "Answers one buyer question in full, then hands off to the next step." },
  { name: "Tool", what: "A free tool or guide the buyer uses to finish their spec." },
  { name: "Trust", what: "Proof for quality and purchasing: certifications, people, results." },
  { name: "Conversion", what: "The form or contact page every other page points to." },
];

// The 16 pages in the sitemap John's copy doc covers. Every other page was added to answer
// questions from the workshop and the brief; the Site IA flags them for the client to confirm.
export const DOC_PAGES = new Set(["/", "/industries", "/industries/medical", "/industries/industrial", "/industries/performance-textiles", "/industries/athletic-and-outdoor", "/industries/inflatables-and-structures", "/industries/military-and-defense", "/films", "/films/matte-film", "/quality", "/compare", "/compare/big-converter-or-made-to-order", "/compare/argotec-alternatives", "/company", "/customers"]);

export const byNav = (nav: string) => PAGES.filter((p) => p.nav === nav);
export const findPage = (path: string) => PAGES.find((p) => p.path === path) as Page;
