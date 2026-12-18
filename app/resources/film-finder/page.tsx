import type { Metadata } from "next";
import { crumbs, pages } from "@/lib/site";
import { PageIntro } from "@/components/blocks/page-intro";
import { Section } from "@/components/blocks/section";
import { Related } from "@/components/blocks/related";
import { FilmFinder } from "@/components/resources/film-finder";

export const metadata: Metadata = {
  title: "TPU film finder",
  description: "Five questions about your product, and a starting TPU grade, hardness and finish: polyether, polyester or aliphatic.",
};

export default function FilmFinderPage() {
  return (
    <>
      <PageIntro
        crumbs={crumbs("resources")}
        question={pages.filmFinder.question}
        title="Find your film in five questions."
        lede="No spec yet? That's fine. Tell us about your product and we'll point you to a starting grade, hardness and finish."
      />
      <Section>
        <FilmFinder />
      </Section>
      <Related keys={["films", "tpuVsOther", "checklist"]} />
    </>
  );
}
