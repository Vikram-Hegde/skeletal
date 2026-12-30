import { Check, Copy } from "@phosphor-icons/react";
import { Button, Cluster, Container, Icon, Stack } from "@skeletal";
import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { copyText } from "@/docs/code";
import { TOKENS, TOKEN_GROUPS, type TokenDef } from "@/themer/tokens";

export const Route = createFileRoute("/docs/tokens")({
  component: TokensPage,
});

const CSS_SNIPPET = `:root {\n${TOKENS.map((token) => `  ${token.name}: ${token.defaultValue};`).join("\n")}\n}`;
const JSON_SNIPPET = JSON.stringify(
  Object.fromEntries(TOKENS.map((token) => [token.name, token.defaultValue])),
  null,
  2,
);

function slugify(value: string): string {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "-");
}

function TokensPage() {
  const [copied, setCopied] = useState<string | null>(null);

  const copy = async (key: string, text: string) => {
    await copyText(text);
    setCopied(key);
    window.setTimeout(() => setCopied(null), 1500);
  };

  return (
    <Cluster
      as="main"
      className="docs-main"
      justify="center"
      align="flex-start"
      space="2.5rem"
      id="docs-main"
      tabIndex={-1}
    >
      <Container as="article" className="docs-page" max="46rem" padding="0" style={{ marginInline: 0 }}>
        <Stack space="2rem">
          <Stack space="0.75rem">
            <Stack space="0.25rem">
              <h1 className="docs-page__title">Tokens</h1>
              <p className="docs-page__blurb">
                Every <code>--sk-*</code> design token. Colors use <code>light-dark()</code>, so
                each swatch shows both modes. Click a token name to copy its{" "}
                <code>var(--…)</code> reference.
              </p>
            </Stack>
            <Cluster space="0.375rem">
              <Button variant="outline" size="sm" onClick={() => copy("css", CSS_SNIPPET)}>
                <Icon name={copied === "css" ? Check : Copy} size={14} />
                {copied === "css" ? "Copied CSS" : "Copy CSS"}
              </Button>
              <Button variant="outline" size="sm" onClick={() => copy("json", JSON_SNIPPET)}>
                <Icon name={copied === "json" ? Check : Copy} size={14} />
                {copied === "json" ? "Copied JSON" : "Copy JSON"}
              </Button>
            </Cluster>
          </Stack>

          {TOKEN_GROUPS.map((group) => (
            <section className="docs-section" key={group} id={`sec-${slugify(group)}`}>
              <h2 className="docs-section__title">{group}</h2>
              <div className="docs-tokens">
                {TOKENS.filter((token) => token.group === group).map((token) => (
                  <TokenRow
                    key={token.name}
                    token={token}
                    copied={copied === token.name}
                    onCopy={() => copy(token.name, `var(${token.name})`)}
                  />
                ))}
              </div>
            </section>
          ))}
        </Stack>
      </Container>
    </Cluster>
  );
}

function TokenRow({
  token,
  copied,
  onCopy,
}: {
  token: TokenDef;
  copied: boolean;
  onCopy: () => void;
}) {
  return (
    <div className="docs-token">
      <div className="docs-token__specimen" aria-hidden="true">
        {token.type === "color" ? (
          <>
            <span className="docs-token__swatch" style={{ colorScheme: "light", background: `var(${token.name})` }} />
            <span className="docs-token__swatch" style={{ colorScheme: "dark", background: `var(${token.name})` }} />
          </>
        ) : token.type === "radius" ? (
          <span
            className="docs-token__radius"
            style={{ borderRadius: `var(${token.name})` }}
          />
        ) : (
          <span
            className="docs-token__shadow"
            style={{ boxShadow: `var(${token.name})` }}
          />
        )}
      </div>
      <div className="docs-token__body">
        <button
          type="button"
          className="docs-token__name"
          onClick={onCopy}
          aria-label={`Copy var(${token.name})`}
        >
          <code>{token.name}</code>
          <Icon name={copied ? Check : Copy} size={13} />
        </button>
        <span className="docs-token__description">{token.description}</span>
        <code className="docs-token__value">{token.defaultValue}</code>
      </div>
    </div>
  );
}
