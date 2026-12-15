"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Wireframe mode. Every photo and video on the page is hidden and its frame turns into a
 * gray box that says what goes there (from the image's alt text or the video's file name),
 * so the review is about structure and copy, not the look.
 */
function label(el: HTMLImageElement | HTMLVideoElement) {
  if (el instanceof HTMLVideoElement) {
    const src = el.currentSrc || el.querySelector("source")?.getAttribute("src") || el.getAttribute("src") || "";
    const name = src.split("/").pop()?.replace(/\.\w+$/, "").replace(/[-_]/g, " ") ?? "";
    return `Video${name ? `: ${name}` : ""}`;
  }
  const alt = el.getAttribute("alt")?.trim();
  return alt ? `Image: ${alt}` : "Image";
}

function mark(root: ParentNode) {
  root.querySelectorAll<HTMLImageElement | HTMLVideoElement>("main img:not([data-keep-img]), main video:not([data-keep-img]), footer img, footer video, header img, [data-slot=sheet-content] img:not([data-keep-img])").forEach((el) => {
    if (el.closest(".brand-preview")) return;
    const box = el.parentElement;
    if (!box || box.dataset.wf) return;
    // A WebP fallback beside its video shares the frame, so the first one marks it and the rest skip.
    box.dataset.wf = "box";
    const tag = document.createElement("span");
    tag.className = "wf-label";
    tag.textContent = label(el);
    box.appendChild(tag);
  });
}

export function Placeholders() {
  const pathname = usePathname();
  useEffect(() => {
    mark(document);
    const obs = new MutationObserver(() => mark(document));
    obs.observe(document.body, { childList: true, subtree: true });
    return () => obs.disconnect();
  }, [pathname]);
  return null;
}
