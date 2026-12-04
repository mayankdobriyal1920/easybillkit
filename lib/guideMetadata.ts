import type { Metadata } from "next";
import { guides } from "@/data/guides";

/**
 * Per-guide SEO metadata: unique title + description from guide content,
 * with a self-referencing canonical URL.
 */
export function guideMetadata(key: string): Metadata {
  const guide = guides[key];
  return {
    title: guide.title,
    description: guide.intro,
    alternates: { canonical: `/guides/${key}-invoice` },
  };
}
