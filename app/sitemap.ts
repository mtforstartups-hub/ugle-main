import type { MetadataRoute } from "next";
import { SITE_URL } from "@/app/lib/seo";
import {
  getAuthorsForIndex,
  getPublishedAnswersForIndex,
  getPublishedPostsForIndex,
} from "@/lib/payload/queries";

export const dynamic = "force-dynamic";

const STATIC_ROUTES: Record<string, string> = {
  "": "2026-09-16",
  "/about": "2026-08-24",
  "/how-it-works": "2026-08-24",
  "/pricing": "2026-09-16",
  "/use-cases": "2026-07-16",
  "/education": "2026-08-24",
  "/blog": "2026-09-16",
  "/answers": "2026-11-07",
  "/changelog": "2026-09-16",
  "/download": "2026-08-24",
  "/request-trial": "2026-09-16",
  "/request-demo": "2026-08-24",
  "/contact": "2026-08-24",
  "/security": "2026-08-24",
  "/privacy-policy": "2026-08-24",
  "/terms": "2026-08-24",
  "/eula": "2026-08-24",
  "/notice": "2026-08-24",
};

// Use-case slugs — keep in sync with generateStaticParams in app/use-cases/[slug]/page.tsx
const USE_CASE_ROUTES: Record<string, string> = {
  newsrooms: "2026-07-16",
  podcasts: "2026-07-16",
  journalists: "2026-07-16",
};

function toEntry(
  path: string,
  lastModified?: string | Date | null,
): MetadataRoute.Sitemap[number] {
  return {
    url: `${SITE_URL}${path}`,
    ...(lastModified
      ? {
          lastModified:
            lastModified instanceof Date ? lastModified : new Date(lastModified),
        }
      : {}),
  };
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [posts, answers, authors] = await Promise.all([
    getPublishedPostsForIndex(),
    getPublishedAnswersForIndex(),
    getAuthorsForIndex(),
  ]);

  const staticRoutes = Object.entries(STATIC_ROUTES).map(([path, date]) =>
    toEntry(path, date),
  );

  const blogRoutes = posts.map((post) =>
    toEntry(`/blog/${post.slug}`, post.updatedAt ?? post.publishedAt),
  );

  const answerRoutes = answers.map((answer) =>
    toEntry(`/answers/${answer.slug}`, answer.updatedAt ?? answer.publishedAt),
  );

  const authorRoutes = authors.map((author) =>
    toEntry(`/authors/${author.slug}`, author.updatedAt),
  );

  const useCaseRoutes = Object.entries(USE_CASE_ROUTES).map(([slug, date]) =>
    toEntry(`/use-cases/${slug}`, date),
  );

  return [
    ...staticRoutes,
    ...blogRoutes,
    ...answerRoutes,
    ...authorRoutes,
    ...useCaseRoutes,
  ];
}
