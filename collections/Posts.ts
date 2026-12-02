import type { CollectionConfig, Payload } from "payload";

async function resolveAuthorSlug(
  author: unknown,
  payload: Payload,
): Promise<string | null> {
  if (!author) return null;
  if (typeof author === "object" && "slug" in author) {
    return typeof (author as { slug?: unknown }).slug === "string"
      ? (author as { slug: string }).slug
      : null;
  }
  if (typeof author === "number" || typeof author === "string") {
    try {
      const doc = await payload.findByID({
        collection: "authors",
        id: author,
        depth: 0,
      });
      return doc?.slug ?? null;
    } catch {
      return null;
    }
  }
  return null;
}
import { slug } from "../fields/slug";
import { contentEditor } from "../lib/payload/editor";
import { estimateReadingTime } from "../lib/payload/reading-time";
import { revalidateBlogPaths } from "../lib/payload/revalidate";
import { previewSecretPath, previewSecretUrl } from "../lib/payload/preview";
import { publicOrStaffRead, staffCreate, staffTrashOrAdminDelete, staffUpdate } from "../lib/payload/access";

export const Posts: CollectionConfig = {
  slug: "posts",
  labels: { singular: "Post", plural: "Posts" },
  admin: {
    useAsTitle: "title",
    group: "Content",
    defaultColumns: ["title", "category", "author", "_status", "publishedAt", "updatedAt"],
    listSearchableFields: ["title", "slug", "excerpt"],
    pagination: { defaultLimit: 25 },
    preview: (doc) => (doc?.slug ? previewSecretUrl("posts", String(doc.slug)) : null),
    livePreview: {
      url: ({ data }) => previewSecretPath("posts", data?.slug),
    },
  },
  defaultSort: "-publishedAt",
  versions: {
    drafts: { autosave: true, schedulePublish: true },
    maxPerDoc: 50,
  },
  trash: true,
  access: {
    read: publicOrStaffRead,
    create: staffCreate,
    update: staffUpdate,
    delete: staffTrashOrAdminDelete,
  },
  hooks: {
    beforeValidate: [
      ({ data }) => {
        if (data) {
          if (data.content) {
            (data as Record<string, unknown>).readingTime = estimateReadingTime(data.content);
          }
          if (!data.publishedAt) {
            data.publishedAt = new Date().toISOString();
          }
        }
        return data;
      },
    ],
    afterChange: [
      async ({ doc, previousDoc, req }) => {
        // Payload creates an empty draft the first time the create view
        // renders. Calling revalidatePath during that render is unsupported
        // in Next.js, and an empty draft has no public paths to refresh.
        if (!doc.slug && !previousDoc?.slug) return doc;
        const [authorSlug, previousAuthorSlug] = await Promise.all([
          resolveAuthorSlug(doc.author, req.payload),
          resolveAuthorSlug(previousDoc?.author, req.payload),
        ]);
        await revalidateBlogPaths(doc.slug, previousDoc?.slug, [
          authorSlug,
          previousAuthorSlug,
        ]);
        return doc;
      },
    ],
    afterDelete: [
      async ({ doc, req }) => {
        const post = doc as { slug?: string; author?: unknown };
        const authorSlug = await resolveAuthorSlug(post?.author, req.payload);
        await revalidateBlogPaths(post?.slug, undefined, [authorSlug]);
        return doc;
      },
    ],
  },
  fields: [
    { name: "title", type: "text", required: true, index: true, admin: { description: "Post title" } },
    slug("title"),
    {
      name: "excerpt",
      type: "textarea",
      required: true,
      maxLength: 300,
      admin: { description: "Used on cards and as fallback meta description. Max ~300 chars." },
    },
    {
      name: "tldr",
      type: "textarea",
      required: false,
      maxLength: 500,
      admin: {
        description:
          "Optional 40–60 word direct answer shown at the top of the article for readers and AI answer extraction.",
      },
    },
    {
      name: "heroImage",
      type: "upload",
      relationTo: "media",
      required: true,
      admin: { description: "1600×900 recommended" },
    },
    {
      name: "content",
      type: "richText",
      required: true,
      editor: contentEditor,
    },
    {
      name: "category",
      type: "relationship",
      relationTo: "categories",
      required: true,
      admin: { position: "sidebar", description: "Single category" },
    },
    {
      name: "author",
      type: "relationship",
      relationTo: "authors",
      required: true,
      admin: { position: "sidebar" },
    },
    {
      name: "publishedAt",
      type: "date",
      required: true,
      admin: {
        position: "sidebar",
        date: { pickerAppearance: "dayAndTime" },
        description: "Publication date. Defaults to now on first publish.",
      },
    },
    {
      name: "readingTime",
      type: "number",
      required: false,
      admin: { position: "sidebar", description: "Minutes. Auto-computed from content." },
      defaultValue: 1,
    },
    {
      name: "featured",
      type: "checkbox",
      required: false,
      defaultValue: false,
      admin: {
        position: "sidebar",
        description:
          "Shows the post in the blog's Editor's picks shelf (up to 4, newest first). Featured posts are hidden from the main feed.",
      },
    },
    {
      name: "relatedPosts",
      type: "relationship",
      relationTo: "posts",
      hasMany: true,
      required: false,
      admin: {
        description: "Max 3. Only the posts you pick here appear in the Related posts section.",
      },
    },
    {
      name: "relatedAnswers",
      type: "relationship",
      relationTo: "answers",
      hasMany: true,
      maxDepth: 0,
      required: false,
      admin: { description: "Max 3" },
    },
    // meta group injected by @payloadcms/plugin-seo
  ],
};
