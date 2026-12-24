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
  films: "Tell us what the film needs to do. We'll send samples, usually within two days.",
  howToOrder: "Your film is made to order for your project, so your price comes on your quote, along with the minimum and the lead time.",
  spec: "Only your name and work email are required, so leave blank anything you don't know yet. We'll tell you the price, the lead time and the minimum.",
  processing: "Polyester is RF and ultrasonic weldable and acts as an adhesive when heated. Polyether can be welded and laminated. Test samples on your own equipment before you decide.",
  checklist: "Twelve lines. You won't know all of them on a new project. Mark the rest as not yet, so nobody mistakes a guess for a requirement.",
  medical: "Medical products require the greatest level of care. Our TPU film is made to order for exactly what you need, so the doctors who use it and the patients who need it always get the best.",
  faq: "Mostly the minimum, stock, timing, sizes and samples. Here are the straight answers.",
  customers: "Here are a few projects we're proud of. Names stay out unless the customer has said yes.",
  compare: "There's no single best TPU film supplier, only a better or worse fit for what you're making. Ask these questions of us and of everyone else.",
  outdoor: "Seams, bonded layers, shapewear and protective garments. Film that stretches, seals and holds up.",
  filmFinder: "No spec yet? Answer five questions about your product, and get a starting grade, hardness and finish.",
  contact: "We'll be there to respond, from your first inquiry through your production run.",
  company: "We've been making TPU film in Branford, Connecticut, for more than 25 years. American Polyfilm was started by someone in the industry who needed a supplier that would actually help. That's still the whole idea.",
  tpuVsOther: "We only make TPU, so read this with that in mind. Here's where it wins, and where another film is the better call.",
  textiles: "Film made to the thickness, width and hardness your line requires, including waterproof breathable film.",
  industrial: "Flame retardant, UV protection, antimicrobial and custom colors. Made for whatever you need.",
  quality: "American Polyfilm has been an ISO-certified polyurethane film supplier since 2007.",
  glossary: "Plain definitions of the terms buyers, engineers and quality teams use to talk about an order.",
  inflatables: "The right film depends on what it's holding and for how long. Helium and air don't behave the same way, so the film shouldn't be the same either.",
  defense: "Every roll is extruded in our U.S. facility. If your program needs domestic supply and a supplier that answers the phone, we're the place to start.",
  resources: "Free tools and plain guides for finishing your spec, whether you're buying film or figuring out what film you need.",
};
