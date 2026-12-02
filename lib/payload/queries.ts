import { draftMode } from "next/headers";
import type { Where } from "payload";
import { cache } from "react";

import type { Answer, Author, BlogSetting, Media, Post } from "@/payload-types";
import { getPayloadClient } from "./getPayload";

async function isDraftMode(): Promise<boolean> {
  const dm = await draftMode();
  return Boolean(dm.isEnabled);
}

export const DEFAULT_POSTS_PER_PAGE = 4;
export const DEFAULT_ANSWERS_PER_PAGE = 10;

// `cache` dedupes within a single request: pages call these from both
// `generateMetadata` and the page component, which would otherwise hit the
// database twice for the same document.
export const getBlogSettings = cache(async (): Promise<BlogSetting | null> => {
  const payload = await getPayloadClient();
  try {
    return await payload.findGlobal({ slug: "blog-settings", depth: 1 });
  } catch {
    return null;
  }
});

export const getAnswersSettings = cache(async () => {
  const payload = await getPayloadClient();
  try {
    return await payload.findGlobal({ slug: "answers-settings", depth: 1 });
  } catch {
    return null;
  }
});

export async function getPostsPage({
  page = 1,
  limit = DEFAULT_POSTS_PER_PAGE,
  categorySlug,
  excludeFeatured,
}: {
  page?: number;
  limit?: number;
  categorySlug?: string;
  excludeFeatured?: boolean;
}) {
  const payload = await getPayloadClient();
  const draft = await isDraftMode();

  const where: Where = {};
  if (!draft) where._status = { equals: "published" };
  if (categorySlug) where["category.slug"] = { equals: categorySlug };
  if (excludeFeatured) where.featured = { not_equals: true };

  return payload.find({
    collection: "posts",
    where,
    sort: "-publishedAt",
    limit,
    page,
    depth: 2,
    draft,
    overrideAccess: draft,
  });
}

/**
 * Posts marked `featured` in the CMS, newest first. The listing shows these in
 * the editor's-picks band above the grid and hides them from the feed.
 */
export async function getFeaturedPosts(limit = 4): Promise<Post[]> {
  const payload = await getPayloadClient();
  const result = await payload.find({
    collection: "posts",
    where: { _status: { equals: "published" }, featured: { equals: true } },
    sort: "-publishedAt",
    limit,
    depth: 2,
  });
  return result.docs as Post[];
}

export async function getAllPostSlugs() {
  const payload = await getPayloadClient();
  const result = await payload.find({
    collection: "posts",
    where: { _status: { equals: "published" } },
    limit: 0,
    depth: 0,
    pagination: false,
  });
  return result.docs.map((post) => post.slug).filter(Boolean) as string[];
}

export async function getPublishedPostsForIndex() {
  const payload = await getPayloadClient();
  const result = await payload.find({
    collection: "posts",
    where: { _status: { equals: "published" } },
    sort: "-publishedAt",
    limit: 0,
    depth: 0,
    pagination: false,
    select: {
      slug: true,
      title: true,
      excerpt: true,
      publishedAt: true,
      updatedAt: true,
    },
  });
  return result.docs.filter((post) => Boolean(post.slug));
}

export async function getPublishedPostsFull(): Promise<Post[]> {
  const payload = await getPayloadClient();
  const result = await payload.find({
    collection: "posts",
    where: { _status: { equals: "published" } },
    sort: "-publishedAt",
    limit: 0,
    depth: 1,
    pagination: false,
  });
  return (result.docs as Post[]).filter((post) => Boolean(post.slug));
}

export const getPostBySlug = cache(
  async (slug: string): Promise<Post | null> => {
    const payload = await getPayloadClient();
    const draft = await isDraftMode();

    const result = await payload.find({
      collection: "posts",
      where: draft
        ? { slug: { equals: slug } }
        : { slug: { equals: slug }, _status: { equals: "published" } },
      limit: 1,
      depth: 3,
      draft,
      overrideAccess: draft,
    });

    return (result.docs[0] as Post | undefined) ?? null;
  },
);

export async function getRelatedPosts(post: Post, limit = 3): Promise<Post[]> {
  const selected = Array.isArray(post.relatedPosts)
    ? post.relatedPosts.slice(0, limit)
    : [];

  // Related posts are editor-curated. If nothing was selected there is no
  // section to render; never fall back to automatic suggestions.
  if (selected.length === 0) return [];

  const populated = selected.filter(
    (item): item is Post => typeof item === "object",
  );
  if (populated.length === selected.length) return populated;

  // Older rows (or shallow queries) can still hold raw IDs. Resolve those and
  // keep the order the editor picked.
  const ids = selected.filter(
    (item): item is number => typeof item === "number",
  );
  if (ids.length === 0) return populated;

  const payload = await getPayloadClient();
  const result = await payload.find({
    collection: "posts",
    where: { id: { in: ids } },
    limit: ids.length,
    depth: 1,
    pagination: false,
  });

  const byId = new Map(result.docs.map((doc) => [doc.id, doc]));
  return selected
    .map((item) => (typeof item === "object" ? item : byId.get(item)))
    .filter((item): item is Post => Boolean(item));
}

export async function getRelatedAnswersForPost(
  post: Post,
  limit = 3,
): Promise<Answer[]> {
  const raw = Array.isArray(post.relatedAnswers) ? post.relatedAnswers : [];
  if (raw.length === 0) return [];

  const seen = new Set<number>();
  const selected = raw
    .filter((item) => {
      const id = typeof item === "object" ? item.id : item;
      if (typeof id !== "number" || seen.has(id)) return false;
      seen.add(id);
      return true;
    })
    .slice(0, limit);

  if (selected.length === 0) return [];

  const populated = selected.filter(
    (item): item is Answer => typeof item === "object" && item._status === "published",
  );
  const ids = selected.filter(
    (item): item is number => typeof item === "number",
  );

  if (ids.length === 0) return populated;

  const payload = await getPayloadClient();
  const result = await payload.find({
    collection: "answers",
    where: {
      id: { in: ids },
      _status: { equals: "published" },
    },
    limit: ids.length,
    depth: 1,
    pagination: false,
  });

  const byId = new Map(result.docs.map((doc) => [doc.id, doc as Answer]));
  return selected
    .map((item) =>
      typeof item === "object"
        ? item._status === "published"
          ? item
          : undefined
        : byId.get(item),
    )
    .filter((item): item is Answer => Boolean(item));
}

export async function getAnswersPage({
  page = 1,
  limit = DEFAULT_ANSWERS_PER_PAGE,
  categorySlug,
  productArea,
  excludeFeatured,
}: {
  page?: number;
  limit?: number;
  categorySlug?: string;
  productArea?: string;
  excludeFeatured?: boolean;
}) {
  const payload = await getPayloadClient();
  const draft = await isDraftMode();

  const where: Where = {};
  if (!draft) where._status = { equals: "published" };
  if (categorySlug) where["category.slug"] = { equals: categorySlug };
  if (productArea) where.productArea = { equals: productArea };
  if (excludeFeatured) where.featured = { not_equals: true };

  return payload.find({
    collection: "answers",
    where,
    sort: "order",
    limit,
    page,
    depth: 2,
    draft,
    overrideAccess: draft,
  });
}

export async function getFeaturedAnswers(limit = 4) {
  const payload = await getPayloadClient();
  const result = await payload.find({
    collection: "answers",
    where: { _status: { equals: "published" }, featured: { equals: true } },
    sort: "order",
    limit,
    depth: 1,
  });
  return result.docs as Answer[];
}

export async function getAnswerCategories() {
  const payload = await getPayloadClient();
  const result = await payload.find({
    collection: "categories",
    where: { usedFor: { in: ["answers"] } },
    sort: "name",
    limit: 100,
    depth: 0,
  });
  return result.docs;
}

export async function getRelatedPostsForAnswer(
  answer: Answer,
  limit = 3,
): Promise<Post[]> {
  const selected = Array.isArray(answer.relatedPosts)
    ? answer.relatedPosts.slice(0, limit)
    : [];

  // Related posts are editor-curated. If nothing was selected there is no
  // section to render; never fall back to automatic suggestions.
  if (selected.length === 0) return [];

  const seen = new Set<number>();
  const uniqueSelected = selected.filter((item) => {
    const id = typeof item === "object" ? item.id : item;
    if (typeof id !== "number" || seen.has(id)) return false;
    seen.add(id);
    return true;
  });

  const ids = uniqueSelected.filter(
    (item): item is number => typeof item === "number",
  );

  let byId = new Map<number, Post>();
  if (ids.length > 0) {
    const payload = await getPayloadClient();
    const result = await payload.find({
      collection: "posts",
      where: {
        id: { in: ids },
        _status: { equals: "published" },
      },
      limit: ids.length,
      depth: 1,
      pagination: false,
    });
    byId = new Map(result.docs.map((doc) => [doc.id, doc as Post]));
  }

  return uniqueSelected
    .map((item) =>
      typeof item === "object"
        ? item._status === "published" || item._status === undefined
          ? item
          : undefined
        : byId.get(item),
    )
    .filter((item): item is Post => Boolean(item));
}

export async function getAllAnswerSlugs() {
  const payload = await getPayloadClient();
  const result = await payload.find({
    collection: "answers",
    where: { _status: { equals: "published" } },
    limit: 0,
    depth: 0,
    pagination: false,
  });
  return result.docs.map((answer) => answer.slug).filter(Boolean) as string[];
}

export async function getPublishedAnswersForIndex() {
  const payload = await getPayloadClient();
  const result = await payload.find({
    collection: "answers",
    where: { _status: { equals: "published" } },
    sort: "order",
    limit: 0,
    depth: 0,
    pagination: false,
    select: {
      slug: true,
      question: true,
      shortAnswer: true,
      publishedAt: true,
      updatedAt: true,
    },
  });
  return result.docs.filter((answer) => Boolean(answer.slug));
}

export async function getPublishedAnswersFull(): Promise<Answer[]> {
  const payload = await getPayloadClient();
  const result = await payload.find({
    collection: "answers",
    where: { _status: { equals: "published" } },
    sort: "order",
    limit: 0,
    depth: 1,
    pagination: false,
  });
  return (result.docs as Answer[]).filter((answer) => Boolean(answer.slug));
}

export async function getAllAuthorSlugs() {
  const payload = await getPayloadClient();
  const result = await payload.find({
    collection: "authors",
    limit: 0,
    depth: 0,
    pagination: false,
    select: { slug: true },
  });
  return result.docs.map((author) => author.slug).filter(Boolean) as string[];
}

export async function getAuthorsForIndex() {
  const payload = await getPayloadClient();
  const result = await payload.find({
    collection: "authors",
    limit: 0,
    depth: 0,
    pagination: false,
    select: { slug: true, updatedAt: true },
  });
  return result.docs.filter((author) => Boolean(author.slug));
}

export const getAuthorBySlug = cache(
  async (slug: string): Promise<Author | null> => {
    const payload = await getPayloadClient();
    const result = await payload.find({
      collection: "authors",
      where: { slug: { equals: slug } },
      limit: 1,
      depth: 1,
    });
    return (result.docs[0] as Author | undefined) ?? null;
  },
);

export async function getPostsByAuthor(
  authorId: number,
  { page = 1, limit = 20 }: { page?: number; limit?: number } = {},
) {
  const payload = await getPayloadClient();
  return payload.find({
    collection: "posts",
    where: {
      _status: { equals: "published" },
      author: { equals: authorId },
    },
    sort: "-publishedAt",
    page,
    limit,
    depth: 2,
  });
}

export const getAnswerBySlug = cache(
  async (slug: string): Promise<Answer | null> => {
    const payload = await getPayloadClient();
    const draft = await isDraftMode();

    const result = await payload.find({
      collection: "answers",
      where: draft
        ? { slug: { equals: slug } }
        : { slug: { equals: slug }, _status: { equals: "published" } },
      limit: 1,
      depth: 3,
      draft,
      overrideAccess: draft,
    });

    return (result.docs[0] as Answer | undefined) ?? null;
  },
);

export async function getRelatedAnswers(answer: Answer, limit = 3) {
  const payload = await getPayloadClient();
  const manual = Array.isArray(answer.relatedAnswers)
    ? answer.relatedAnswers.filter(
        (item): item is Answer => typeof item === "object",
      )
    : [];

  if (manual.length >= limit) return manual.slice(0, limit);

  const excludeIds = [answer.id, ...manual.map((item) => item.id)];
  const remaining = limit - manual.length;

  const categoryId =
    answer.category && typeof answer.category === "object"
      ? answer.category.id
      : answer.category;

  // Same fallback as getRelatedPosts: prefer the category, then fill with
  // recent published answers so new entries always surface related content.
  const sameCategory = categoryId
    ? await payload.find({
        collection: "answers",
        where: {
          _status: { equals: "published" },
          id: { not_in: excludeIds },
          category: { equals: categoryId },
        },
        sort: "order",
        limit: remaining,
        depth: 1,
      })
    : null;

  const collected = sameCategory?.docs ?? [];

  if (collected.length < remaining) {
    const fallback = await payload.find({
      collection: "answers",
      where: {
        _status: { equals: "published" },
        id: { not_in: [...excludeIds, ...collected.map((item) => item.id)] },
      },
      sort: "order",
      limit: remaining - collected.length,
      depth: 1,
    });
    collected.push(...fallback.docs);
  }

  return [...manual, ...collected].slice(0, limit);
}

export function mediaFrom(
  value: Media | number | null | undefined,
): Media | null {
  return value && typeof value === "object" ? value : null;
}
