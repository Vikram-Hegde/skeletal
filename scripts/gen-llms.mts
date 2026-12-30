/**
 * Generates the LLM-friendly docs surface from the same docs registry that
 * renders the site:
 *   playground/public/llms.txt
 *   playground/public/llms-full.txt
 *   playground/public/docs/<docId>.md
 *
 * Runs through Vite's SSR loader so `@/` and `@skeletal` aliases (and the
 * demo TSX imported by doc files) resolve exactly as they do in the site.
 * Wired into `build:docs` and `play`; output is gitignored.
 */
import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { createServer } from "vite";

const root = process.cwd();
const publicDir = join(root, "playground/public");
const docsDir = join(publicDir, "docs");

const server = await createServer({
  configFile: join(root, "vite.config.ts"),
  server: { middlewareMode: true },
  appType: "custom",
  logLevel: "error",
});

let docs: Record<string, string> = {};
let llms = "";
let llmsFull = "";
try {
  const mod = await server.ssrLoadModule("/src/docs/markdown.ts");
  docs = mod.buildDocsMarkdown();
  llms = mod.buildLlmsTxt();
  llmsFull = mod.buildLlmsFullTxt();
} finally {
  await server.close();
}

await mkdir(docsDir, { recursive: true });
for (const [id, markdown] of Object.entries(docs)) {
  await writeFile(join(docsDir, `${id}.md`), markdown, "utf8");
}
await writeFile(join(publicDir, "llms.txt"), llms, "utf8");
await writeFile(join(publicDir, "llms-full.txt"), llmsFull, "utf8");
console.log(`gen-llms: wrote llms.txt, llms-full.txt, and ${Object.keys(docs).length} docs`);
