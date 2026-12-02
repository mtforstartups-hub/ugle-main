import { beforeEach, describe, expect, it, vi } from "vitest";
import type { Answer, Post } from "@/payload-types";

const mocks = vi.hoisted(() => ({
  draftMode: vi.fn(),
  find: vi.fn(),
  findGlobal: vi.fn(),
}));

vi.mock("next/headers", () => ({ draftMode: mocks.draftMode }));
vi.mock("../getPayload", () => ({
  getPayloadClient: vi.fn(async () => ({
    find: mocks.find,
    findGlobal: mocks.findGlobal,
  })),
}));

import {
  getAnswerBySlug,
  getAnswersPage,
  getFeaturedPosts,
  getPostBySlug,
  getPostsPage,
  getRelatedAnswersForPost,
  getRelatedPosts,
  getRelatedPostsForAnswer,
} from "../queries";

const post = (id: number, overrides: Partial<Post> = {}) =>
  ({ id, slug: `post-${id}`, title: `Post ${id}`, ...overrides }) as unknown as Post;

describe("payload queries", () => {
  beforeEach(() => {
    mocks.draftMode.mockResolvedValue({ isEnabled: false });
    mocks.find.mockReset();
    mocks.findGlobal.mockReset();
    mocks.find.mockResolvedValue({ docs: [], totalPages: 0 });
  });

  describe("getRelatedPosts", () => {
    it("returns nothing when the editor selected no related posts", async () => {
      await expect(getRelatedPosts(post(1, { relatedPosts: [] }))).resolves.toEqual([]);
      expect(mocks.find).not.toHaveBeenCalled();
    });

    it("keeps the editor's order for populated relations", async () => {
      const first = post(2);
      const second = post(3);
      const source = post(1, { relatedPosts: [second, first] });

      await expect(getRelatedPosts(source)).resolves.toEqual([second, first]);
      expect(mocks.find).not.toHaveBeenCalled();
    });

    it("resolves raw IDs and preserves the selected order", async () => {
      mocks.find.mockResolvedValue({ docs: [post(3), post(2)] });
      const source = post(1, { relatedPosts: [2, 3] });

      const result = await getRelatedPosts(source);

      expect(mocks.find).toHaveBeenCalledWith(
        expect.objectContaining({
          collection: "posts",
          where: { id: { in: [2, 3] } },
          depth: 1,
          pagination: false,
        })
      );
      expect(result.map((item) => item.id)).toEqual([2, 3]);
    });

    it("drops IDs that no longer resolve", async () => {
      mocks.find.mockResolvedValue({ docs: [post(2)] });
      const source = post(1, { relatedPosts: [2, 999] });

      const result = await getRelatedPosts(source);

      expect(result.map((item) => item.id)).toEqual([2]);
    });

    it("honours the limit", async () => {
      const source = post(1, { relatedPosts: [post(2), post(3), post(4), post(5)] });
      const result = await getRelatedPosts(source, 2);
      expect(result).toHaveLength(2);
    });
  });

  describe("getRelatedPostsForAnswer", () => {
    const answer = (overrides: Partial<Answer> = {}) =>
      ({ id: 1, slug: "a-1", question: "Q?", ...overrides }) as unknown as Answer;

    it("returns nothing when no related posts are explicitly selected", async () => {
      await expect(getRelatedPostsForAnswer(answer({ relatedPosts: [] }))).resolves.toEqual([]);
      expect(mocks.find).not.toHaveBeenCalled();
    });

    it("deduplicates selected posts and skips drafts", async () => {
      const p2 = post(2, { _status: "published" });
      const p3 = post(3, { _status: "draft" });
      const result = await getRelatedPostsForAnswer(
        answer({ relatedPosts: [p2, p2, p3] }),
      );
      expect(result.map((p) => p.id)).toEqual([2]);
      expect(mocks.find).not.toHaveBeenCalled();
    });

    it("resolves raw IDs without falling back to category posts", async () => {
      mocks.find.mockResolvedValue({ docs: [post(5, { _status: "published" })] });
      const result = await getRelatedPostsForAnswer(answer({ relatedPosts: [5, 5] }));
      expect(result.map((p) => p.id)).toEqual([5]);
    });
  });

  describe("getRelatedAnswersForPost", () => {
    const answerDoc = (id: number, overrides: Partial<Answer> = {}) =>
      ({ id, slug: `a-${id}`, question: `Q${id}?`, _status: "published", ...overrides }) as unknown as Answer;

    it("deduplicates answer IDs before applying the limit", async () => {
      mocks.find.mockResolvedValue({
        docs: [answerDoc(10), answerDoc(11), answerDoc(12)],
      });
      const source = post(1, { relatedAnswers: [10, 10, 11, 12, 13] });

      const result = await getRelatedAnswersForPost(source, 3);

      expect(mocks.find).toHaveBeenCalledWith(
        expect.objectContaining({
          collection: "answers",
          where: { id: { in: [10, 11, 12] }, _status: { equals: "published" } },
          limit: 3,
        }),
      );
      expect(result.map((item) => item.id)).toEqual([10, 11, 12]);
    });
  });

  describe("getPostsPage", () => {
    it("filters to published posts for anonymous visitors", async () => {
      await getPostsPage({ page: 2, limit: 5 });

      expect(mocks.find).toHaveBeenCalledWith(
        expect.objectContaining({
          collection: "posts",
          where: { _status: { equals: "published" } },
          page: 2,
          limit: 5,
          draft: false,
          overrideAccess: false,
        })
      );
    });

    it("drops the status filter and enables draft access in preview", async () => {
      mocks.draftMode.mockResolvedValue({ isEnabled: true });

      await getPostsPage({});

      expect(mocks.find).toHaveBeenCalledWith(
        expect.objectContaining({
          where: {},
          draft: true,
          overrideAccess: true,
        })
      );
    });

    it("filters by category slug", async () => {
      await getPostsPage({ categorySlug: "product" });

      expect(mocks.find).toHaveBeenCalledWith(
        expect.objectContaining({
          where: {
            _status: { equals: "published" },
            "category.slug": { equals: "product" },
          },
        })
      );
    });

    it("excludes featured posts when asked", async () => {
      await getPostsPage({ excludeFeatured: true });

      expect(mocks.find).toHaveBeenCalledWith(
        expect.objectContaining({
          where: {
            _status: { equals: "published" },
            featured: { not_equals: true },
          },
        })
      );
    });
  });

  describe("getFeaturedPosts", () => {
    it("selects published featured posts, newest first", async () => {
      mocks.find.mockResolvedValueOnce({ docs: [post(1), post(2)] });

      const result = await getFeaturedPosts(2);

      expect(mocks.find).toHaveBeenCalledWith(
        expect.objectContaining({
          collection: "posts",
          where: {
            _status: { equals: "published" },
            featured: { equals: true },
          },
          sort: "-publishedAt",
          limit: 2,
        })
      );
      expect(result).toHaveLength(2);
    });
  });

  describe("getPostBySlug", () => {
    it("requires a published post outside preview", async () => {
      mocks.find.mockResolvedValue({ docs: [post(1)] });

      await getPostBySlug("hello");

      expect(mocks.find).toHaveBeenCalledWith(
        expect.objectContaining({
          where: {
            slug: { equals: "hello" },
            _status: { equals: "published" },
          },
          depth: 3,
          draft: false,
          overrideAccess: false,
        })
      );
    });

    it("returns null when the slug is not found", async () => {
      mocks.find.mockResolvedValue({ docs: [] });
      await expect(getPostBySlug("missing")).resolves.toBeNull();
    });
  });

  describe("getAnswersPage", () => {
    it("composes answer filters", async () => {
      await getAnswersPage({
        categorySlug: "privacy",
        productArea: "search",
        excludeFeatured: true,
      });

      expect(mocks.find).toHaveBeenCalledWith(
        expect.objectContaining({
          collection: "answers",
          sort: "order",
          where: {
            _status: { equals: "published" },
            "category.slug": { equals: "privacy" },
            productArea: { equals: "search" },
            featured: { not_equals: true },
          },
        })
      );
    });
  });

  describe("getAnswerBySlug", () => {
    it("returns the published answer", async () => {
      const answer = { id: 1, slug: "q" } as unknown as Answer;
      mocks.find.mockResolvedValue({ docs: [answer] });

      await expect(getAnswerBySlug("q")).resolves.toBe(answer);
    });
  });
});
