import type { Metadata } from "next";
import { HomeContent } from "@/components/home/home-content";
import { VideoFeature } from "@/components/blocks/video-feature";

export const metadata: Metadata = { title: "Home, video version", robots: { index: false } };

/*
 * The home with room for video (John, Dec 23): the hero loop from the January
 * shoot in the hero, and the story video right after the proof points. Both
 * are placeholders until the footage is cut.
 */
function VideoSlot({ label }: { label: string }) {
  return <div data-wf-graphic={label} role="img" aria-label={`Video placeholder: ${label}`} className="size-full bg-muted" />;
}

export default function HomeVideoPage() {
  return (
    <HomeContent
      heroMedia={<VideoSlot label="Video: home hero loop, the bubble rising through the frost line (4 to 6 s)" />}
      story={<VideoFeature title="How American Polyfilm started." line="What Paul and Matt Cassella's father built, what they kept, and what they've added." video="Video: Paul and Matt Cassella on how American Polyfilm started (30 s cut)" />}
    />
  );
}
