import type { MetadataRoute } from "next";
import { SITE_URL } from "@/app/lib/seo";

const DISALLOW_PRIVATE = ["/api/", "/admin", "/graphql", "/dev/"];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: DISALLOW_PRIVATE,
      },
      // Explicit AI search-discovery and user-retrieval bots
      {
        userAgent: [
          "OAI-SearchBot",
          "ChatGPT-User",
          "PerplexityBot",
          "Perplexity-User",
          "Claude-SearchBot",
          "Claude-User",
        ],
        allow: "/",
        disallow: DISALLOW_PRIVATE,
      },
      // Model-training and grounding bots (explicitly allowed for brand/product visibility;
      // switch allow -> disallow if opting out of training while keeping search discovery)
      {
        userAgent: ["GPTBot", "ClaudeBot", "Google-Extended"],
        allow: "/",
        disallow: DISALLOW_PRIVATE,
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: "ugle.ai",
  };
}
