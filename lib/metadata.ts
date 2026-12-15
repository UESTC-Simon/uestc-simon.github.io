import type { Metadata } from "next";
import { profile } from "./profile";

// Both languages share one static URL and one link preview per page.
export function pageMetadata(section: string, summary: string): Metadata {
  const title = `${section} · ${profile.name} 路仕腾`;
  const description = `${profile.name} 路仕腾 · ${summary}`;
  return {
    title,
    description,
    openGraph: { title, description, type: "website" },
  };
}
