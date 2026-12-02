import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  return {
    // Named crawlers repeat the wildcard rules so AI search and assistants can read public pages.
    rules: [
      "*",
      "Googlebot",
      "Bingbot",
      "OAI-SearchBot",
      "ChatGPT-User",
      "GPTBot",
      "PerplexityBot",
      "Perplexity-User",
      "ClaudeBot",
      "Claude-SearchBot",
      "Claude-User",
      "Google-Extended",
      "Applebot-Extended",
    ].map((userAgent) => ({ userAgent, allow: "/", disallow: ["/admin/", "/api/"] })),
    sitemap: `${SITE.url}/sitemap.xml`,
  };
}
