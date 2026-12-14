import { SwipeRow } from "@/components/site/swipe-row";

type Person = { name: string; role: string };

/** The team as portraits with name and role below: a swipe row on phones, four across from tablet up. */
export function PeopleRow({ people }: { people: Person[] }) {
  return (
    <SwipeRow
      label="The people"
      listClassName="-mx-[var(--gutter)] mt-10 scroll-px-[var(--gutter)] gap-4 px-[var(--gutter)] md:mx-0 md:grid md:grid-cols-4 md:gap-6 md:overflow-visible md:px-0"
      controlsClassName="mt-8"
    >
      {people.map((p) => (
        <li key={p.name} className="w-[72%] shrink-0 snap-start sm:w-[44%] md:w-auto">
          <div data-wf-graphic={`Portrait: ${p.name}`} className="relative aspect-[4/5] overflow-hidden bg-muted" />
          <p className="mt-4 text-[1.125rem] leading-snug">{p.name}</p>
          {p.role ? <p className="mt-1 text-[0.9375rem] text-muted-foreground">{p.role}</p> : null}
        </li>
      ))}
    </SwipeRow>
  );
}
