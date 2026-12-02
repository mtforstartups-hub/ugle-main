import type { Metadata } from "next";

export const SITE_URL = "https://ugle.ai";

const OG_ICON = {
  url: "/ugle-icon.png",
  width: 800,
  height: 800,
  alt: "Ugle - Local-First Media Search",
};

const OG_IMAGE = {
  url: "/UgleOGImage.png",
  width: 1200,
  height: 630,
  alt: "Ugle - Local-First Media Search",
};

export const OG_IMAGES = [OG_ICON, OG_IMAGE];

export const DEFAULT_SOCIAL_IMAGE = OG_IMAGE;

export const OG_DEFAULTS: NonNullable<Metadata["openGraph"]> = {
  type: "website",
  siteName: "Ugle",
  locale: "en_US",
  images: OG_IMAGES,
};

export const TWITTER_DEFAULTS: NonNullable<Metadata["twitter"]> = {
  card: "summary_large_image",
  images: [OG_IMAGE.url],
};

export function canonicalFor(path: string): { canonical: string } {
  return { canonical: path === "/" ? "/" : path.replace(/\/+$/, "") };
}

export function absoluteUrl(path: string): string {
  // Media stored in Vercel Blob (and Payload in dev) already returns an
  // absolute URL. Do not prefix those with the site origin.
  if (/^https?:\/\//i.test(path)) return path;
  return `${SITE_URL}${path === "/" ? "" : path}`;
}

export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

type SocialImage = {
  url: string;
  alt: string;
  width: number;
  height: number;
};

type PageSeoInput = {
  title: string;
  description: string;
  path: string;
  ogType?: "website" | "article";
  socialImage?: SocialImage;
  rssUrl?: string;
};

export function stripBrandSuffix(title: string): string {
  return title.replace(/\s*[—|-]\s*Ugle$/i, "").trim() || title;
}

export function pageMetadata({
  title,
  description,
  path,
  ogType = "website",
  socialImage,
  rssUrl,
}: PageSeoInput): Metadata {
  const cleanTitle = stripBrandSuffix(title);
  const image = socialImage ?? DEFAULT_SOCIAL_IMAGE;

  return {
    title: cleanTitle,
    description,
    alternates: {
      ...canonicalFor(path),
      ...(rssUrl
        ? {
            types: {
              "application/rss+xml": absoluteUrl(rssUrl),
            },
          }
        : {}),
    },
    openGraph: {
      ...OG_DEFAULTS,
      type: ogType,
      url: path,
      title: cleanTitle,
      description,
      images: socialImage ? [image] : OG_IMAGES,
    },
    twitter: {
      ...TWITTER_DEFAULTS,
      title: cleanTitle,
      description,
      images: [image.url],
    },
  };
}