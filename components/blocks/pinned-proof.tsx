import Image from "next/image";
import { BrandBars } from "@/components/elements/brand-bars";

type Proof = { index: string; title: string; body: string; fact: string };

const proofs: Proof[] = [
  {
    index: "01",
    title: "Samples in days, not months.",
    body: "In stock film ships within two business days, or overnight on your FedEx account. About two square yards, not a postage stamp swatch.",
    fact: "2 business days",
  },
  {
    index: "02",
    title: "Production runs that make sense.",
    body: "Standard runs start around 1,500 to 2,000 lb. Sized to a program that is still growing, not to a converter's capacity plan.",
    fact: "From 1,500 lb",
  },
  {
    index: "03",
    title: "Two ways to make film.",
    body: "Blown film up to about 100 inches wide. Flat die film up to 36 inches, with a matte finish and no processing aids.",
    fact: "100 in / 36 in",
  },
];

/**
 * The film holds still, full screen, while the three proof points from the
 * copy doc scroll over it (after Loop Industries). CSS sticky only: no
 * scroll hijacking, and it degrades to a plain stack without motion.
 */
export function PinnedProof() {
  return (
    <section data-bg="#020e1d" aria-labelledby="proof-heading" className="on-ink relative bg-ink text-white">
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        <Image src="/media/film-light.webp" alt="" aria-hidden fill sizes="100vw" className="object-cover object-[60%_40%]" />
        <div aria-hidden className="absolute inset-0 bg-[linear-gradient(90deg,rgba(2,14,29,0.92)_0%,rgba(2,14,29,0.7)_42%,rgba(2,14,29,0.05)_100%)]" />
        <div className="shell absolute inset-x-0 top-24 md:top-28">
          <h2 id="proof-heading" className="label flex items-center gap-2.5 text-film">
            <BrandBars />
            Why teams switch to us
          </h2>
        </div>
      </div>

      <div className="relative -mt-[100svh]">
        {proofs.map((p) => (
          <div key={p.index} className="shell flex min-h-[100svh] items-center">
            <div className="grid w-full gap-8 md:grid-cols-12">
              <div className="md:col-span-7 lg:col-span-6">
                <p className="num font-mono text-[0.75rem] tracking-[0.06em] text-white/60">
                  {p.index} <span className="text-white/30">/ 03</span>
                </p>
                <p className="display mt-6 text-balance text-[length:var(--fs-h1)] leading-[1]">{p.title}</p>
                <p className="mt-6 max-w-[42ch] text-pretty text-[length:var(--fs-lead)] leading-[1.5] text-white/80">{p.body}</p>
                <p className="mt-10 inline-block border-t border-film pt-3 font-mono text-[0.875rem] uppercase tracking-[0.06em] text-film">{p.fact}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
