import { DOC_GROUPS, DOCS } from "@/docs";
import type { Doc, DocProps, ResolvedDoc } from "@/docs";

const SITE_ORIGIN = "https://vikram-hegde.github.io";

/** Vite's base, always with a leading and trailing slash (e.g. `/skeletal/`). */
function basePath(): string {
  const base = import.meta.env.BASE_URL || "/";
  return `/${base.replace(/^\/+|\/+$/g, "")}/`.replace(/^\/\/$/, "/");
}

/** Path of a doc's Markdown twin, relative to the site base (e.g. `docs/button.md`). */
export function docMarkdownPath(id: string): string {
  return `docs/${id}.md`;
}

/** Absolute URL of the docs site, with trailing slash. */
export function siteUrl(): string {
  return `${SITE_ORIGIN}${basePath()}`;
}

function escapeCell(value: string): string {
  return value.replace(/\|/g, "\\|").replace(/\r?\n/g, " ").trim();
}

function codeFence(code: string): string {
  const longest = Math.max(0, ...[...code.matchAll(/`+/g)].map((match) => match[0].length));
  return "`".repeat(Math.max(3, longest + 1));
}

function propsTable(props: DocProps[]): string {
  const rows = props.map(
    (prop) =>
      `| \`${escapeCell(prop.name)}\` | \`${escapeCell(prop.type)}\` | \`${escapeCell(prop.default)}\` | ${escapeCell(prop.description)} |`,
  );
  return ["| Prop | Type | Default | Description |", "| --- | --- | --- | --- |", ...rows].join(
    "\n",
  );
}

/** Serialize one docs page to Markdown for LLMs, search, and the Copy page action. */
export function docToMarkdown(doc: ResolvedDoc | Doc): string {
  const url = `${siteUrl()}docs/${doc.id}`;
  const props = "props" in doc && doc.props ? doc.props : [];
  const parts: string[] = [`# ${doc.name}`, "", `> ${doc.blurb}`, "", `Source: ${url}`];

  for (const example of doc.examples) {
    parts.push("", `## ${example.title}`);
    if (example.code) {
      const fence = codeFence(example.code);
      parts.push("", `${fence}tsx`, example.code, fence);
    }
  }

  if (props.length > 0) {
    parts.push("", "## API", "", propsTable(props));
  }

  return `${parts.join("\n")}\n`;
}

/** Markdown files for every doc: `{ [docId]: markdown }`. */
export function buildDocsMarkdown(): Record<string, string> {
  return Object.fromEntries(DOCS.map((doc) => [doc.id, docToMarkdown(doc)]));
}

/** llms.txt index (https://llmstxt.org): grouped links to every Markdown twin. */
export function buildLlmsTxt(): string {
  const base = siteUrl();
  const lines = [
    "# Skeletal",
    "",
    "> A minimal React design system: accessible primitives built on Base UI, fully typed APIs, themable tokens, and layout components.",
    "",
    `Base URL: ${base}`,
    "",
    "Install: `pnpm add @vikram-hegde/skeletal @phosphor-icons/react` (peer dependencies: `react`, `react-dom`). Import the stylesheet once: `import \"@vikram-hegde/skeletal/index.css\"`.",
    "",
  ];

  for (const group of DOC_GROUPS) {
    lines.push(`## ${group.label}`, "");
    for (const doc of group.docs) {
      lines.push(`- [${doc.name}](${base}${docMarkdownPath(doc.id)}): ${doc.blurb}`);
    }
    lines.push("");
  }

  lines.push(
    "## Optional",
    "",
    "- [Full documentation](" + base + "llms-full.txt): every page concatenated",
    "- [GitHub](https://github.com/Vikram-Hegde/skeletal): source code",
    "",
  );

  return lines.join("\n");
}

/** Every docs page concatenated into one file for whole-library context. */
export function buildLlmsFullTxt(): string {
  return DOCS.map((doc) => docToMarkdown(doc)).join("\n---\n\n");
}
