import { describe, expect, it } from "vitest";

import { lexicalToMarkdown } from "../lexical-text";

describe("lexicalToMarkdown", () => {
  it("serializes headings, paragraphs, links, and flat lists", () => {
    const md = lexicalToMarkdown({
      root: {
        children: [
          { type: "heading", tag: "h2", children: [{ type: "text", text: "How it works" }] },
          {
            type: "paragraph",
            children: [
              { type: "text", text: "Visit " },
              {
                type: "link",
                fields: { url: "/pricing" },
                children: [{ type: "text", text: "pricing" }],
              },
              { type: "text", text: "." },
            ],
          },
          {
            type: "list",
            listType: "bullet",
            children: [
              { type: "listitem", children: [{ type: "text", text: "Fast" }] },
              { type: "listitem", children: [{ type: "text", text: "Local" }] },
            ],
          },
        ],
      },
    });

    expect(md).toBe("## How it works\n\nVisit [pricing](/pricing).\n\n- Fast\n- Local");
  });

  it("resolves internal document links to collection paths", () => {
    const md = lexicalToMarkdown({
      root: {
        children: [
          {
            type: "paragraph",
            children: [
              { type: "text", text: "Read " },
              {
                type: "link",
                fields: {
                  linkType: "internal",
                  doc: { relationTo: "posts", value: { slug: "why-local-first" } },
                },
                children: [{ type: "text", text: "our post" }],
              },
              { type: "text", text: " or " },
              {
                type: "link",
                fields: {
                  linkType: "internal",
                  doc: { relationTo: "answers", value: 42 },
                  url: "https://ugle.ai/answers",
                },
                children: [{ type: "text", text: "answers" }],
              },
              { type: "text", text: "." },
            ],
          },
        ],
      },
    });

    expect(md).toBe("Read [our post](/blog/why-local-first) or [answers](https://ugle.ai/answers).");
  });

  it("keeps every line of a multiline note inside the blockquote", () => {
    const md = lexicalToMarkdown({
      root: {
        children: [
          {
            type: "block",
            fields: {
              blockType: "note",
              variant: "warning",
              title: "Privacy",
              body: "First line.\n\nSecond line.",
            },
          },
        ],
      },
    });

    expect(md).toBe("> **Privacy:** First line.\n>\n> Second line.");
  });

  it("includes queryBox label and description alongside query", () => {
    const md = lexicalToMarkdown({
      root: {
        children: [
          {
            type: "block",
            fields: {
              blockType: "queryBox",
              label: "Warning",
              query: "secret interview",
              description: "Do not use this query on shared machines.",
            },
          },
        ],
      },
    });

    expect(md).toBe(
      "**Warning:** `secret interview`\nDo not use this query on shared machines.",
    );
  });

  it("serializes chipGrid title and items when it is the entire body", () => {
    const md = lexicalToMarkdown({
      root: {
        children: [
          {
            type: "block",
            fields: {
              blockType: "chipGrid",
              title: "Supported formats",
              items: [{ text: "MP4" }, { text: "WAV" }],
            },
          },
        ],
      },
    });

    expect(md).toBe("**Supported formats**\n- MP4\n- WAV");
  });

  it("escapes literal pipes and sizes table headers/separators to the widest row", () => {
    const md = lexicalToMarkdown({
      root: {
        children: [
          {
            type: "block",
            fields: {
              blockType: "dataTable",
              columns: [{ header: "Mode | Type" }, { header: "Speed" }],
              rows: [
                { cells: [{ value: "Local | On-device" }, { value: "<30ms" }, { value: "Extra" }] },
                { cells: [{ value: "Cloud" }] },
              ],
            },
          },
        ],
      },
    });

    expect(md).toBe(
      "| Mode \\| Type | Speed |  |\n| --- | --- | --- |\n| Local \\| On-device | <30ms | Extra |\n| Cloud |",
    );
  });

  it("renders nested lists indented beneath parent items", () => {
    const md = lexicalToMarkdown({
      root: {
        children: [
          {
            type: "list",
            listType: "number",
            children: [
              {
                type: "listitem",
                children: [
                  { type: "text", text: "Parent" },
                  {
                    type: "list",
                    listType: "bullet",
                    children: [
                      { type: "listitem", children: [{ type: "text", text: "Child A" }] },
                      { type: "listitem", children: [{ type: "text", text: "Child B" }] },
                    ],
                  },
                ],
              },
              { type: "listitem", children: [{ type: "text", text: "Second" }] },
            ],
          },
        ],
      },
    });

    expect(md).toBe("1. Parent\n  - Child A\n  - Child B\n2. Second");
  });
});
