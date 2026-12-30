import { Check, Copy } from "@phosphor-icons/react";
import { Box, Button, Icon } from "@skeletal";
import { useMemo, useState } from "react";
import { tokenize } from "rangi";
import { githubDark, githubLight } from "rangi/themes";
import type { ThemeMode } from "@/theme";

export async function copyText(text: string): Promise<void> {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand("copy");
    textarea.remove();
  }
}

export function CodeBlock({ code, theme }: { code: string; theme: ThemeMode }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    await copyText(code);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1500);
  };

  return (
    <Box className="docs-code" background="var(--docs-code-bg)" padding="0">
      <HighlightedCode code={code} theme={theme} />
      <Button className="docs-copy" variant="ghost" size="sm" onClick={copy} aria-label="Copy code">
        <Icon name={copied ? Check : Copy} size={14} />
        {copied ? "Copied" : "Copy"}
      </Button>
    </Box>
  );
}

export function HighlightedCode({ code, theme }: { code: string; theme: ThemeMode }) {
  return (
    <pre>
      <code>
        <HighlightedTokens code={code} lang="tsx" theme={theme} />
      </code>
    </pre>
  );
}

export function HighlightedTokens({
  code,
  theme,
  lang = "ts",
}: {
  code: string;
  theme: ThemeMode;
  lang?: string;
}) {
  const palette = theme === "dark" ? githubDark : githubLight;
  const tokens = useMemo(() => tokenize(code, { lang }), [code, lang]);
  const spans = useMemo(() => {
    let offset = 0;
    return tokens.map((token) => {
      const start = offset;
      offset += token.text.length;
      const color = token.type ? palette.tokens[token.type] : undefined;
      return (
        <span key={start} style={color ? { color } : undefined}>
          {token.text}
        </span>
      );
    });
  }, [tokens, palette]);
  return <>{spans}</>;
}
