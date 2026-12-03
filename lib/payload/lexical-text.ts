import { resolveLinkHref, type LinkFields } from "./link-href";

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
        const href = resolveLinkHref(node.fields as LinkFields | undefined);
        return href && href !== "#" ? `[${label}](${href})` : label;
      }
      if (Array.isArray(node.children)) return extractInline(node.children);
      return "";
    })
    .join("");
}

function escapeTableCell(value: string): string {
  return value.replace(/\|/g, "\\|").replace(/\r?\n/g, " ");
}

function serializeList(listNode: LexicalNode, indent = 0): string[] {
  const items = Array.isArray(listNode.children) ? listNode.children : [];
  const prefixPad = "  ".repeat(indent);
  const lines: string[] = [];

  items.forEach((item, idx) => {
    const children = Array.isArray(item.children) ? item.children : [];
    const inlineChildren = children.filter((child) => child.type !== "list");
    const nestedLists = children.filter((child) => child.type === "list");

    const text = extractInline(inlineChildren).trim();
    if (text) {
      const marker = listNode.listType === "number" ? `${idx + 1}.` : "-";
      lines.push(`${prefixPad}${marker} ${text}`);
    }

    for (const nested of nestedLists) {
      lines.push(...serializeList(nested, indent + 1));
    }
  });

  return lines;
}

function serializeBlock(fields?: Record<string, unknown>): string {
  if (!fields) return "";
  const blockType = typeof fields.blockType === "string" ? fields.blockType : "";

  switch (blockType) {
    case "note": {
      const title = typeof fields.title === "string" ? `**${fields.title}:** ` : "";
      const body = typeof fields.body === "string" ? fields.body : "";
      if (!body) return "";
      const lines = body.split(/\r?\n/);
      const first = `> ${title}${lines[0]}`;
      const rest = lines.slice(1).map((line) => (line ? `> ${line}` : ">"));
      return [first, ...rest].join("\n");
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
      const rowWidths = rows.map((r) =>
        Array.isArray((r as { cells?: unknown[] }).cells)
          ? (r as { cells: unknown[] }).cells.length
          : 0,
      );
      const colCount = Math.max(cols.length, ...rowWidths);
      const headerCells = Array.from({ length: colCount }, (_, i) =>
        escapeTableCell((cols[i] as { header?: string } | undefined)?.header ?? ""),
      );
      const header = `| ${headerCells.join(" | ")} |`;
      const sep = `| ${Array.from({ length: colCount }, () => "---").join(" | ")} |`;
      const body = rows
        .map((r) => {
          const cells = Array.isArray((r as { cells?: unknown[] }).cells)
            ? (r as { cells: { value?: string }[] }).cells
            : [];
          return `| ${cells.map((c) => escapeTableCell(c.value ?? "")).join(" | ")} |`;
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
      const label =
        typeof fields.label === "string" && fields.label.trim()
          ? fields.label.trim()
          : "Query";
      const query = typeof fields.query === "string" ? fields.query.trim() : "";
      const description =
        typeof fields.description === "string" ? fields.description.trim() : "";
      if (!query && !description) return "";
      const parts: string[] = [];
      if (query) parts.push(`**${label}:** \`${query}\``);
      else parts.push(`**${label}**`);
      if (description) parts.push(description);
      return parts.join("\n");
    }
    case "chipGrid": {
      const title = typeof fields.title === "string" ? fields.title.trim() : "";
      const items = Array.isArray(fields.items) ? fields.items : [];
      const itemLines = items
        .map((item) =>
          typeof (item as { text?: unknown }).text === "string"
            ? (item as { text: string }).text.trim()
            : "",
        )
        .filter(Boolean)
        .map((text) => `- ${text}`);
      if (!title && itemLines.length === 0) return "";
      return [title ? `**${title}**` : "", ...itemLines].filter(Boolean).join("\n");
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
        const lines = serializeList(node);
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
