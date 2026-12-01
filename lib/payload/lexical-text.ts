type LexicalNode = {
  type?: string;
  tag?: string;
  listType?: string;
  text?: string;
  url?: string;
  children?: LexicalNode[];
  fields?: Record<string, unknown>;
};

type SerializedStateLike = {
  root?: {
    children?: LexicalNode[];
  };
} | null | undefined;

function extractInline(nodes?: LexicalNode[]): string {
  if (!Array.isArray(nodes)) return "";
  return nodes
    .map((node) => {
      if (node.type === "text") return node.text ?? "";
      if (node.type === "linebreak") return "\n";
      if (node.type === "link" || node.type === "autolink") {
        const label = extractInline(node.children);
        const url = typeof node.fields?.url === "string" ? node.fields.url : undefined;
        return url ? `[${label}](${url})` : label;
      }
      if (Array.isArray(node.children)) return extractInline(node.children);
      return "";
    })
    .join("");
}

function serializeBlock(fields?: Record<string, unknown>): string {
  if (!fields) return "";
  const blockType = typeof fields.blockType === "string" ? fields.blockType : "";

  switch (blockType) {
    case "note": {
      const title = typeof fields.title === "string" ? `**${fields.title}:** ` : "";
      const body = typeof fields.body === "string" ? fields.body : "";
      return body ? `> ${title}${body}` : "";
    }
    case "stepList": {
      const steps = Array.isArray(fields.steps) ? fields.steps : [];
      return steps
        .map((s, idx) => {
          const item = s as { title?: string; description?: string };
          return `${idx + 1}. **${item.title ?? ""}**${item.description ? `: ${item.description}` : ""}`;
        })
        .join("\n");
    }
    case "comparisonGrid": {
      const leftLabel = typeof fields.leftLabel === "string" ? fields.leftLabel : "Option A";
      const leftValue = typeof fields.leftValue === "string" ? fields.leftValue : "";
      const rightLabel = typeof fields.rightLabel === "string" ? fields.rightLabel : "Option B";
      const rightValue = typeof fields.rightValue === "string" ? fields.rightValue : "";
      return `- **${leftLabel}:** ${leftValue}\n- **${rightLabel}:** ${rightValue}`;
    }
    case "dataTable": {
      const cols = Array.isArray(fields.columns) ? fields.columns : [];
      const rows = Array.isArray(fields.rows) ? fields.rows : [];
      if (cols.length === 0) return "";
      const header = `| ${cols.map((c) => (c as { header?: string }).header ?? "").join(" | ")} |`;
      const sep = `| ${cols.map(() => "---").join(" | ")} |`;
      const body = rows
        .map((r) => {
          const cells = Array.isArray((r as { cells?: unknown[] }).cells)
            ? (r as { cells: { value?: string }[] }).cells
            : [];
          return `| ${cells.map((c) => c.value ?? "").join(" | ")} |`;
        })
        .join("\n");
      return [header, sep, body].filter(Boolean).join("\n");
    }
    case "statCard": {
      const value = typeof fields.value === "string" ? fields.value : "";
      const label = typeof fields.label === "string" ? fields.label : "";
      return value || label ? `**${value}** — ${label}` : "";
    }
    case "queryBox": {
      const query = typeof fields.query === "string" ? fields.query : "";
      return query ? `Query: \`${query}\`` : "";
    }
    default:
      return "";
  }
}

export function lexicalToMarkdown(data: SerializedStateLike): string {
  const children = data?.root?.children;
  if (!Array.isArray(children)) return "";

  const blocks: string[] = [];

  for (const node of children) {
    switch (node.type) {
      case "heading": {
        const level = Math.min(6, Math.max(2, Number(node.tag?.replace("h", "")) || 2));
        const text = extractInline(node.children).trim();
        if (text) blocks.push(`${"#".repeat(level)} ${text}`);
        break;
      }
      case "paragraph": {
        const text = extractInline(node.children).trim();
        if (text) blocks.push(text);
        break;
      }
      case "quote": {
        const text = extractInline(node.children).trim();
        if (text) blocks.push(`> ${text}`);
        break;
      }
      case "list": {
        const items = Array.isArray(node.children) ? node.children : [];
        const lines = items
          .map((item, idx) => {
            const text = extractInline(item.children).trim();
            if (!text) return "";
            return node.listType === "number" ? `${idx + 1}. ${text}` : `- ${text}`;
          })
          .filter(Boolean);
        if (lines.length > 0) blocks.push(lines.join("\n"));
        break;
      }
      case "block": {
        const rendered = serializeBlock(node.fields);
        if (rendered) blocks.push(rendered);
        break;
      }
      default: {
        const text = extractInline(node.children).trim();
        if (text) blocks.push(text);
      }
    }
  }

  return blocks.join("\n\n");
}
