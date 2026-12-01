import { SITE_URL } from "@/app/lib/seo";
import { lexicalToMarkdown } from "@/lib/payload/lexical-text";
import {
  getPublishedAnswersFull,
  getPublishedPostsFull,
} from "@/lib/payload/queries";

export const revalidate = 3600;

export async function GET() {
  const [posts, answers] = await Promise.all([
    getPublishedPostsFull(),
    getPublishedAnswersFull(),
  ]);

  const sections: string[] = [
    "# Ugle — Full Knowledge Corpus",
    "",
    "> Find the exact moment inside any recording, locally on your machine, with no uploads and no cloud.",
    "",
    "Ugle is a local-first search application for media professionals, newsrooms, journalists, and podcast producers. It indexes video and audio archives directly on-device with sub-30ms search, 90+ supported languages, and zero cloud uploads.",
    "",
    `- Index: ${SITE_URL}/llms.txt`,
    `- Sitemap: ${SITE_URL}/sitemap.xml`,
    `- Pricing: ${SITE_URL}/pricing`,
    `- Security: ${SITE_URL}/security`,
  ];

  if (answers.length > 0) {
    sections.push("", "## Answers");
    for (const answer of answers) {
      const body = lexicalToMarkdown(answer.answer);
      sections.push(
        "",
        `### ${answer.question}`,
        `URL: ${SITE_URL}/answers/${answer.slug}`,
        `Updated: ${answer.updatedAt}`,
        "",
        answer.shortAnswer,
        ...(body ? ["", body] : []),
      );
    }
  }

  if (posts.length > 0) {
    sections.push("", "## Articles");
    for (const post of posts) {
      const body = lexicalToMarkdown(post.content);
      const authorName =
        post.author && typeof post.author === "object" ? post.author.name : undefined;
      sections.push(
        "",
        `### ${post.title}`,
        `URL: ${SITE_URL}/blog/${post.slug}`,
        ...(authorName ? [`Author: ${authorName}`] : []),
        `Published: ${post.publishedAt}`,
        `Updated: ${post.updatedAt}`,
        "",
        post.tldr?.trim() ? `**TL;DR:** ${post.tldr.trim()}` : post.excerpt,
        ...(body ? ["", body] : []),
      );
    }
  }

  return new Response(`${sections.join("\n")}\n`, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
