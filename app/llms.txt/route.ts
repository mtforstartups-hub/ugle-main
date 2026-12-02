import { SITE_URL } from "@/app/lib/seo";
import {
  getPublishedAnswersForIndex,
  getPublishedPostsForIndex,
} from "@/lib/payload/queries";

export const revalidate = 3600;

export async function GET() {
  const [posts, answers] = await Promise.all([
    getPublishedPostsForIndex(),
    getPublishedAnswersForIndex(),
  ]);

  const lines: string[] = [
    "# Ugle",
    "",
    "> Find the exact moment inside any recording, locally on your machine, with no uploads and no cloud.",
    "",
    "Ugle is a local-first search application for media professionals, newsrooms, journalists, and podcast producers. It indexes video and audio archives directly on-device with sub-30ms search, 90+ supported languages, and zero cloud uploads.",
    "",
    `For the full-text corpus of all published articles and answers, see [llms-full.txt](${SITE_URL}/llms-full.txt).`,
    "",
    "## Core Pages",
    "",
    `- [Overview](${SITE_URL}/): Product overview, key differentiators, and features.`,
    `- [How It Works](${SITE_URL}/how-it-works): On-device transcription, local search index, and precision timestamp clip extraction.`,
    `- [Pricing](${SITE_URL}/pricing): Solo and Team annual/monthly licences, zero cloud fees, and educational access.`,
    `- [Download](${SITE_URL}/download): Desktop installers for macOS (Apple Silicon / Intel) and Windows (64-bit).`,
    `- [Security & Privacy](${SITE_URL}/security): 100% private architecture, zero cloud telemetry, and local storage details.`,
    `- [About Us](${SITE_URL}/about): Company mission, team, and local-first software philosophy.`,
    `- [Changelog](${SITE_URL}/changelog): Product updates, engine enhancements, and release notes.`,
    "",
    "## Use Cases",
    "",
    `- [Newsrooms](${SITE_URL}/use-cases/newsrooms): Fast soundbite search and segment clipping before broadcast deadlines.`,
    `- [Podcast Producers](${SITE_URL}/use-cases/podcasts): Search across full back-catalogues of episodes without re-listening.`,
    `- [Journalists](${SITE_URL}/use-cases/journalists): Confidential, searchable archives of source interviews and recordings.`,
  ];

  if (answers.length > 0) {
    lines.push("", "## Answers", "");
    for (const answer of answers) {
      lines.push(
        `- [${answer.question}](${SITE_URL}/answers/${answer.slug}): ${answer.shortAnswer}`,
      );
    }
  }

  if (posts.length > 0) {
    lines.push("", "## Articles", "");
    for (const post of posts) {
      lines.push(
        `- [${post.title}](${SITE_URL}/blog/${post.slug}): ${post.excerpt}`,
      );
    }
  }

  return new Response(`${lines.join("\n")}\n`, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
