import { describe, expect, it } from "vitest";

import { lexicalToMarkdown } from "../lexical-text";

describe("lexicalToMarkdown", () => {
  it("serializes headings, paragraphs, links, and lists", () => {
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

  it("serializes data tables and notes", () => {
    const md = lexicalToMarkdown({
      root: {
        children: [
          {
            type: "block",
            fields: {
              blockType: "note",
              title: "Privacy",
              body: "No cloud uploads.",
            },
          },
          {
            type: "block",
            fields: {
              blockType: "dataTable",
              columns: [{ header: "Mode" }, { header: "Speed" }],
              rows: [{ cells: [{ value: "Local" }, { value: "<30ms" }] }],
            },
          },
        ],
      },
    });

    expect(md).toContain("> **Privacy:** No cloud uploads.");
    expect(md).toContain("| Mode | Speed |\n| --- | --- |\n| Local | <30ms |");
  });
});
