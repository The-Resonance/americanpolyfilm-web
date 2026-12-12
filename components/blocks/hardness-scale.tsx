import { Reveal } from "@/components/site/reveal";

/** Shore A in context: where our 70 to 95 sits, and where Shore D starts. */
export function HardnessScale() {
  const ticks = [0, 20, 40, 60, 80, 100];
  return (
    <Reveal>
      <div className="relative pt-10">
        <div className="relative h-14 bg-muted">
          <div className="absolute inset-y-0 bg-brand" style={{ left: "70%", width: "25%" }} />
          <span className="label absolute -top-8 right-0 text-right text-primary">We run 70 to 95 Shore A</span>
        </div>
        <div className="relative mt-3 h-5">
          {ticks.map((t) => (
            <span key={t} className="num absolute -translate-x-1/2 font-mono text-[0.8125rem] text-muted-foreground" style={{ left: `${t}%` }}>
              {t}A
            </span>
          ))}
        </div>
        <div className="mt-6 flex justify-between gap-6 text-[0.9375rem]">
          <span className="text-muted-foreground">Softer: rubber band</span>
          <span className="text-right text-muted-foreground">Harder. Past it, Shore D: hockey puck</span>
        </div>
      </div>
    </Reveal>
  );
}
