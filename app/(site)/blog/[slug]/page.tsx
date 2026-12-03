import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { draftMode } from "next/headers";
import { getAllPostSlugs, getPostBySlug, getBlogSettings, getRelatedAnswersForPost, getRelatedPosts } from "@/lib/payload/queries";
import GlobalCTA from "@/app/components/GlobalCTA";
import { AnswerCard } from "@/app/components/answers/AnswerList";
import { PostContent } from "@/app/components/blog/PostContent";
import SocialShare from "@/app/components/blog/SocialShare";
import { pageMetadata } from "@/app/lib/seo";
import Image from "next/image";
import BreadcrumbJsonLd from "@/app/components/Seo/BreadcrumbJsonLd";
import { PreviewOverlay } from "@/app/components/payload/PreviewOverlay";
import {
  SITE_URL,
  absoluteUrl,
  serializeJsonLd,
} from "@/app/lib/seo";

export async function generateStaticParams() {
  const slugs = await getAllPostSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    return {
      title: "Article Not Found",
      description: "The requested blog article could not be found.",
      robots: { index: false, follow: false },
    };
  }

  const heroMedia = post.heroImage && typeof post.heroImage === "object" ? post.heroImage : null;
  const metaImageMedia = post.meta?.image && typeof post.meta.image === "object" ? post.meta.image : null;
  const metaImage = metaImageMedia?.url
    ? { url: metaImageMedia.url, alt: metaImageMedia.alt || post.meta?.title || post.title, width: metaImageMedia.width ?? 1200, height: metaImageMedia.height ?? 630 }
    : heroMedia?.url
    ? { url: heroMedia.url, alt: heroMedia.alt || post.title, width: heroMedia.width ?? 1200, height: heroMedia.height ?? 630 }
    : undefined;

  const metadata = pageMetadata({
    title: post.meta?.title ?? post.title,
    description: post.meta?.description ?? post.excerpt,
    path: `/blog/${slug}`,
    ogType: "article",
    socialImage: metaImage,
  });

  // Drafts and preview renders must never be indexed.
  const dm = await draftMode();
  if (post._status !== "published" || dm.isEnabled) {
    return { ...metadata, robots: { index: false, follow: false } };
  }

  return metadata;
}

export default async function page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) notFound();

  const [settings, relatedPosts, relatedAnswers] = await Promise.all([
    getBlogSettings(),
    getRelatedPosts(post),
    getRelatedAnswersForPost(post),
  ]);

  // Build breadcrumbs for BreadcrumbJsonLd
  const breadcrumbs = [
    { name: "Home", href: SITE_URL },
    { name: "Blog", href: `${SITE_URL}/blog` },
    { name: post.title, href: `${SITE_URL}/blog/${slug}` },
  ];

  // Resolve hero image, category, and author (can be number or populated doc)
  const heroMedia = post.heroImage && typeof post.heroImage === "object" ? post.heroImage : null;
  const category = post.category && typeof post.category === "object" ? post.category : null;
  const author = post.author && typeof post.author === "object" ? post.author : null;
  const authorAvatar = author?.avatar && typeof author.avatar === "object" ? author.avatar : null;
  const authorSameAs = author?.links?.map((l) => l.url).filter(Boolean) ?? [];

  const publishedDate = new Date(post.publishedAt);
  const updatedDate = new Date(post.updatedAt);
  const showUpdated =
    !Number.isNaN(updatedDate.getTime()) &&
    updatedDate.toISOString().slice(0, 10) > publishedDate.toISOString().slice(0, 10);

  const formatDate = (date: Date) =>
    date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });

  // Build BlogPosting JSON-LD
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    image: heroMedia?.url ? [absoluteUrl(heroMedia.url)] : undefined,
    articleSection: category?.name,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt,
    author: author
      ? {
          "@type": "Person",
          name: author.name,
          url: author.slug ? `${SITE_URL}/authors/${author.slug}` : undefined,
          ...(authorSameAs.length > 0 ? { sameAs: authorSameAs } : {}),
        }
      : undefined,
    publisher: {
      "@type": "Organization",
      name: "Ugle",
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/ugle-icon.png`,
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${SITE_URL}/blog/${slug}`,
    },
  };

  // Check if we're in draft mode for live preview banner
  const dm = await draftMode();
  const isPreview = dm.isEnabled;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />
      <BreadcrumbJsonLd items={breadcrumbs} />
      {isPreview && <PreviewOverlay />}
      <div className="max-w-4xl mx-auto px-6 py-24">
        <article className="prose prose-lg max-w-none text-[#3A3A3A] prose-p:leading-[1.65] prose-headings:text-[#3A3A3A] prose-headings:font-bold prose-headings:tracking-tight prose-a:text-[#5DA233] prose-a:font-semibold prose-a:no-underline hover:prose-a:underline prose-strong:text-[#3A3A3A] prose-blockquote:border-l-[3px] prose-blockquote:border-[#75C043] prose-blockquote:bg-[#F7F7F5] prose-blockquote:py-3 prose-blockquote:px-6 prose-blockquote:not-italic prose-blockquote:rounded-r-lg prose-blockquote:text-[#3A3A3A] prose-blockquote:font-medium prose-blockquote:text-[20px]">
          <header className="mb-12">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2 mb-4">
              {category && (
                <span className="inline-block bg-[#75C043]/10 text-[#5DA233] text-[11.5px] font-mono font-bold uppercase tracking-wider px-2.5 py-1 rounded-full">
                  {category.name}
                </span>
              )}
              <time
                dateTime={post.publishedAt}
                className="text-[13px] font-mono text-ugle-gray/70"
              >
                {formatDate(publishedDate)}
              </time>
              {showUpdated && (
                <span className="text-[13px] font-mono text-ugle-gray/70">
                  · Updated{" "}
                  <time dateTime={post.updatedAt}>{formatDate(updatedDate)}</time>
                </span>
              )}
              {post.readingTime ? (
                <span className="text-[13px] font-mono text-ugle-gray/70">
                  · {post.readingTime} min read
                </span>
              ) : null}
            </div>
            <h1 className="text-[36px] md:text-[46px] font-extrabold tracking-[-0.02em] mb-6 text-ugle-slate leading-[1.1]">
              {post.title}
            </h1>
            {author && (
              <div className="not-prose flex items-center gap-3">
                {authorAvatar?.url && (
                  <Image
                    src={authorAvatar.url}
                    alt={authorAvatar.alt || author.name}
                    width={36}
                    height={36}
                    className="h-9 w-9 rounded-full object-cover border border-ugle-light/60"
                  />
                )}
                <div className="text-[14px] leading-tight">
                  <Link
                    href={`/authors/${author.slug}`}
                    className="font-semibold text-ugle-slate hover:text-[#5DA233] transition-colors"
                  >
                    {author.name}
                  </Link>
                  {author.role && (
                    <p className="text-[12.5px] text-ugle-gray/75">{author.role}</p>
                  )}
                </div>
              </div>
            )}
          </header>

          {post.tldr?.trim() && (
            <aside
              aria-label="TL;DR"
              className="not-prose my-8 rounded-xl border border-[#75C043]/30 bg-[#F8FAF9] px-6 py-5"
            >
              <p className="mb-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#5DA233]">
                TL;DR
              </p>
              <p className="text-[16.5px] leading-[1.6] text-ugle-slate">
                {post.tldr.trim()}
              </p>
            </aside>
          )}

          {heroMedia?.url && (
            <figure className="not-prose my-14">
              <div className="relative w-full rounded-2xl overflow-hidden border border-ugle-light/60 shadow-sm aspect-video bg-[#F0F2F0]">
                <Image
                  src={heroMedia.url}
                  alt={heroMedia.alt || post.title}
                  fill
                  className="object-cover object-top"
                  priority
                  sizes="(max-width: 768px) 100vw, 768px"
                />
              </div>
            </figure>
          )}

          <div className="prose prose-lg max-w-none">
            <PostContent content={post.content} />
          </div>
        </article>

        <SocialShare title={post.title} url={absoluteUrl(`/blog/${slug}`)} />

        {/* Related Posts */}
        {relatedPosts.length > 0 && (
          <section className="mt-16">
            <h2 className="text-[22px] font-bold text-ugle-slate mb-8">Related posts</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {relatedPosts.slice(0, 2).map((related) => (
                <Link
                  key={related.id}
                  href={`/blog/${related.slug}`}
                  className="group flex flex-col gap-3 rounded-2xl border border-ugle-light/60 p-6 bg-white shadow-sm hover:shadow-md transition-all"
                >
                  <h3 className="text-[18px] font-bold text-ugle-slate group-hover:text-[#5DA233] transition-colors">
                    {related.title}
                  </h3>
                  <p className="text-[15px] text-ugle-gray line-clamp-2">{related.excerpt}</p>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Related Answers */}
        {relatedAnswers.length > 0 && (
          <section className="mt-16">
            <h2 className="text-[22px] font-bold text-ugle-slate mb-8">Related answers</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {relatedAnswers.map((related) => (
                <AnswerCard key={related.id} answer={related} />
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Full-width CTA band between the article and the footer */}
      <section className="w-full border-t border-ugle-light/60 bg-[#F8FAF9] py-16 md:py-20">
        <GlobalCTA
          title={settings?.cta?.title ?? "Take control of your media."}
          subtitle={settings?.cta?.body ?? "Get 15 days trial and see for yourself."}
          ctaText={settings?.cta?.buttonLabel ?? undefined}
          ctaLink={settings?.cta?.buttonHref ?? undefined}
        />
      </section>
    </>
  );
}