import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/config";

const ROUTES = ["", "/how-it-works", "/benefits", "/membership", "/rewards", "/faq", "/about", "/contact", "/join", "/login", "/app", "/legal/terms", "/legal/draw-terms", "/legal/privacy", "/legal/cookies"];

export default function sitemap(): MetadataRoute.Sitemap {
  return ROUTES.map((r) => ({ url: `${siteUrl}${r}`, changeFrequency: "weekly", priority: r === "" ? 1 : 0.6 }));
}
