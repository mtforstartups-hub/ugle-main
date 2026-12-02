const COLLECTION_ROUTE_PREFIX: Record<string, string> = {
  posts: "/blog",
  answers: "/answers",
  authors: "/authors",
};

export type LinkFields = {
  url?: string;
  newTab?: boolean;
  linkType?: "custom" | "internal";
  doc?: {
    relationTo?: string;
    value?: { slug?: string } | number | string;
  };
};

export function resolveLinkHref(fields?: LinkFields): string {
  if (!fields) return "#";

  const relation = fields.doc;
  const relationSlug =
    relation?.value && typeof relation.value === "object"
      ? relation.value.slug
      : undefined;

  if (relationSlug && relation?.relationTo) {
    const prefix =
      COLLECTION_ROUTE_PREFIX[relation.relationTo] ?? `/${relation.relationTo}`;
    return `${prefix}/${relationSlug}`;
  }

  return fields.url ?? "#";
}
