import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import BreadcrumbJsonLd from "@/app/components/Seo/BreadcrumbJsonLd";
import { pageMetadata, serializeJsonLd, SITE_URL } from "@/app/lib/seo";
import { mapPostToListItem } from "@/lib/payload/blog-list";
import {
  getAllAuthorSlugs,
  getAuthorBySlug,
  getPostsByAuthor,
} from "@/lib/payload/queries";

const AUTHOR_POSTS_PER_PAGE = 20;

export async function generateStaticParams() {
  const slugs = await getAllAuthorSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ page?: string }>;
}): Promise<Metadata> {
  const [{ slug }, { page = "1" }] = await Promise.all([params, searchParams]);
  const pageNum = Math.max(1, parseInt(page, 10) || 1);
  const author = await getAuthorBySlug(slug);

  if (!author) {
    return {
      title: "Author Not Found",
      description: "The requested author profile could not be found.",
      robots: { index: false, follow: false },
    };
  }

  const path = pageNum > 1 ? `/authors/${slug}?page=${pageNum}` : `/authors/${slug}`;

  return pageMetadata({
    title: author.role ? `${author.name} (${author.role})` : author.name,
    description:
      author.bio?.trim() ||
      `Articles and guides written by ${author.name} on Ugle.`,
    path,
  });
}

export default async function AuthorPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ page?: string }>;
}) {
  const [{ slug }, { page = "1" }] = await Promise.all([params, searchParams]);
  const pageNum = Math.max(1, parseInt(page, 10) || 1);
  const author = await getAuthorBySlug(slug);

  if (!author) notFound();

  const postsResult = await getPostsByAuthor(author.id, {
    page: pageNum,
    limit: AUTHOR_POSTS_PER_PAGE,
  });

  if (pageNum > postsResult.totalPages && postsResult.totalPages > 0) {
    notFound();
  }

  const items = postsResult.docs.map(mapPostToListItem);
  const avatar =
    author.avatar && typeof author.avatar === "object" ? author.avatar : null;
  const sameAs = author.links?.map((l) => l.url).filter(Boolean) ?? [];

  const breadcrumbs = [
    { name: "Home", href: SITE_URL },
    { name: "Blog", href: `${SITE_URL}/blog` },
    { name: author.name, href: `${SITE_URL}/authors/${slug}` },
  ];

  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: author.name,
    url: `${SITE_URL}/authors/${slug}`,
    ...(author.role ? { jobTitle: author.role } : {}),
    ...(author.bio ? { description: author.bio } : {}),
    ...(avatar?.url ? { image: avatar.url } : {}),
    ...(sameAs.length > 0 ? { sameAs } : {}),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(personJsonLd) }}
      />
      <BreadcrumbJsonLd items={breadcrumbs} />
      <div className="max-w-4xl mx-auto px-6 py-24">
        <header className="mb-14 flex flex-col sm:flex-row sm:items-center gap-6 border-b border-ugle-light/60 pb-10">
          {avatar?.url && (
            <Image
              src={avatar.url}
              alt={avatar.alt || author.name}
              width={80}
              height={80}
              className="h-20 w-20 rounded-full object-cover border border-ugle-light/60 shrink-0"
            />
          )}
          <div>
            <p className="font-mono text-[11.5px] font-bold uppercase tracking-[0.14em] text-[#5DA233] mb-2">
              Author
            </p>
            <h1 className="text-[32px] md:text-[40px] font-extrabold tracking-[-0.02em] text-ugle-slate leading-tight">
              {author.name}
            </h1>
            {author.role && (
              <p className="mt-1 text-[15px] font-medium text-ugle-gray/80">
                {author.role}
              </p>
            )}
            {author.bio && (
              <p className="mt-4 text-[16.5px] leading-[1.65] text-ugle-gray max-w-2xl">
                {author.bio}
              </p>
            )}
            {author.links && author.links.length > 0 && (
              <div className="mt-4 flex flex-wrap gap-4">
                {author.links.map((link, idx) => (
                  <a
                    key={link.id ?? idx}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[14px] font-semibold text-[#5DA233] hover:underline"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            )}
          </div>
        </header>

        <section>
          <h2 className="mb-6 font-mono text-[13px] font-bold uppercase tracking-[0.14em] text-ugle-gray/70">
            Articles by {author.name}
          </h2>
          {items.length === 0 ? (
            <p className="text-ugle-gray">No published articles yet.</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {items.map((item) => (
                <Link
                  key={item.slug}
                  href={item.path}
                  className="group flex flex-col gap-3 rounded-2xl border border-ugle-light/60 p-6 bg-white shadow-sm hover:shadow-md transition-all"
                >
                  <span className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#5DA233]">
                    {item.tag}
                  </span>
                  <h3 className="text-[18px] font-bold text-ugle-slate group-hover:text-[#5DA233] transition-colors">
                    {item.title}
                  </h3>
                  {item.desc && (
                    <p className="text-[15px] text-ugle-gray line-clamp-2">
                      {item.desc}
                    </p>
                  )}
                  <span className="mt-auto pt-2 font-mono text-[11.5px] text-ugle-gray/60">
                    {item.meta}
                  </span>
                </Link>
              ))}
            </div>
          )}
          {postsResult.totalPages > 1 && (
            <nav
              aria-label="Author articles pagination"
              className="mt-10 flex items-center justify-center gap-4"
            >
              {postsResult.hasPrevPage && (
                <Link
                  href={
                    pageNum - 1 > 1
                      ? `/authors/${slug}?page=${pageNum - 1}`
                      : `/authors/${slug}`
                  }
                  className="px-4 py-2 rounded-lg text-[14px] font-semibold text-ugle-slate hover:text-[#5DA233] transition-colors"
                >
                  Previous
                </Link>
              )}
              <span className="font-mono text-[13px] text-ugle-gray/70">
                Page {pageNum} of {postsResult.totalPages}
              </span>
              {postsResult.hasNextPage && (
                <Link
                  href={`/authors/${slug}?page=${pageNum + 1}`}
                  className="px-4 py-2 rounded-lg text-[14px] font-semibold text-ugle-slate hover:text-[#5DA233] transition-colors"
                >
                  Next
                </Link>
              )}
            </nav>
          )}
        </section>
      </div>
    </>
  );
}
