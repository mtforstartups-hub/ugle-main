import { describe, expect, it } from "vitest";

import { resolveLinkHref } from "../converters";

describe("resolveLinkHref", () => {
  it("resolves internal post relations to /blog/[slug]", () => {
    expect(
      resolveLinkHref({
        linkType: "internal",
        doc: { relationTo: "posts", value: { slug: "why-local-first" } },
      }),
    ).toBe("/blog/why-local-first");
  });

  it("resolves internal answer relations to /answers/[slug]", () => {
    expect(
      resolveLinkHref({
        linkType: "internal",
        doc: { relationTo: "answers", value: { slug: "is-ugle-private" } },
      }),
    ).toBe("/answers/is-ugle-private");
  });

  it("resolves internal author relations to /authors/[slug]", () => {
    expect(
      resolveLinkHref({
        linkType: "internal",
        doc: { relationTo: "authors", value: { slug: "ugle-team" } },
      }),
    ).toBe("/authors/ugle-team");
  });

  it("uses custom url when present and falls back to #", () => {
    expect(resolveLinkHref({ linkType: "custom", url: "https://example.com" })).toBe(
      "https://example.com",
    );
    expect(resolveLinkHref({})).toBe("#");
  });
});
