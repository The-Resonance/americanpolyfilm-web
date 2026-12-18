import type { PageKey } from "@/lib/site";

/**
 * The short answer shown on a related page card, so the card reads as a
 * preview rather than a question (Alex's feedback, John: "give a short
 * answer and users can click for more detail").
 *
 * Each one is that page's intro line, word for word. No new copy here: when
 * a page's intro changes, change it here too. The planned pages use the card
 * text from John's copy doc for them (Dec 18).
 */
export const answers: Partial<Record<PageKey, string>> = {
  films: "You tell us what the film needs to do. We'll match a film and send samples, usually within two days.",
  matte: "The finish isn't the only difference. Flat die film can be made without processing aids, and that could make it the right fit for your project.",
  spec: "Only your name and work email are required, so leave blank anything you don't know yet. We'll tell you the price, the ship date and the minimum.",
  processing: "Polyester is RF and ultrasonic weldable and acts as an adhesive when heated. Polyether welds easily and is easy to laminate. Test samples on your own equipment before you decide.",
  minimum: "Every run is made to order for your project, and each one has setup costs whatever its size, so the minimum keeps a run worth making. If you need less, start with a sample and ask.",
  checklist: "Ten lines. You won't know all of them on a new project. Mark the rest as not yet, so nobody mistakes a guess for a requirement.",
  firstOrder: "Your purchase order locks in the spec. We extrude your film to order, and it ships on the date your quote states.",
  pricing: "Your film is made to order, so your price comes on your quote, with the minimum and the ship date. Need a number for a budget sooner? Ask for a budgetary figure.",
  sizeFirst: "Size the run from what one build uses, plus the scrap you've measured in your own process. Then compare the standard run with a year of use, not just the pilot.",
  medical: "Medical products require the greatest level of care. Our TPU film is made to order for exactly what you need, so the doctors who use it and the patients who need it always get the best.",
  leadTime: "Every quote gives a ship date for that order, and we tell you early if it moves.",
  faq: "Mostly the minimum, stock, timing, sizes and samples. Here are the straight answers.",
  customers: "Here are a few projects we're proud of. Names stay out unless the customer has said yes.",
  compare: "There's no single best TPU film supplier, only a better or worse fit for what you're making. Ask these questions of us and of everyone else.",
  argotec: "Argotec is a long established name in TPU film. But if you need medical film made to order, with faster samples and a direct line to the people making it, here's how we compare.",
  outdoor: "Seams, bonded layers, shapewear and protective garments. Film that stretches, seals and holds up, from people who will work through the details with your product team.",
  filmFinder: "No spec yet? Answer five questions about your product, and get a starting grade, hardness and finish.",
  contact: "For a quote, send your spec through the form. Our team replies within one business day.",
  company: "We've been making TPU film in Branford, Connecticut, for more than 25 years. American Polyfilm was started by someone in the industry who needed a supplier that would actually help. That's still the whole idea.",
  bigVsMto: "Both can make good TPU film. The difference usually shows up before your first order and after it.",
  tpuVsOther: "We only make TPU, so read this with that in mind. Here's where it wins, and where another film is the better call.",
  textiles: "Film made to the thickness, width and hardness your line runs, from a U.S. supplier that ships samples in days, not weeks.",
  secondSource: "Teams add a second film supplier to cut supply risk, shorten lead times or find a minimum that fits. Here's how to do it without stopping production.",
  industrial: "Flame retardant, UV protection, antimicrobial and custom colors. Made for whatever you need.",
  quality: "American Polyfilm has been an ISO-certified polyurethane film supplier since 2007.",
  glossary: "Plain definitions of the terms buyers, engineers and quality teams use to talk about an order.",
  inflatables: "The right film depends on what it's holding and for how long. Helium and air don't behave the same way, so the film shouldn't be the same either.",
  defense: "Every roll is extruded in our U.S. facility. If your program needs domestic supply and a supplier that answers the phone, we're the place to start.",
  resources: "Free tools and plain guides for finishing your spec, whether you're buying film or figuring out what film you need.",
  supplierPacket: "Everything a quality or purchasing team asks a new film supplier for before approving one, in one packet addressed to your company.",
  pilotRun: "Enter your parts and the film each one uses. See how many pounds, square yards and yards of film your pilot needs, next to where a production run starts.",
};
