import { ArrowRight } from "@phosphor-icons/react";
import { Box, Button, Cluster, Container, Icon, Stack } from "@skeletal";
import { createFileRoute, Link } from "@tanstack/react-router";
import { CodeBlock } from "@/docs/code";
import { PmTabs } from "@/docs/PmTabs";
import { useTheme } from "@/theme";

export const Route = createFileRoute("/docs/getting-started")({
  component: GettingStartedPage,
});

const IMPORT_CODE = `import "@vikram-hegde/skeletal/index.css";
import { Button } from "@vikram-hegde/skeletal";

export function App() {
  return <Button>Save changes</Button>;
}`;

function GettingStartedPage() {
  const { effectiveTheme } = useTheme();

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
          <Stack space="0.25rem">
            <h1 className="docs-page__title">Getting started</h1>
            <p className="docs-page__blurb">
              Install Skeletal, load its stylesheet, and render your first component.
            </p>
          </Stack>

          <section className="docs-section" id="sec-install">
            <h2 className="docs-section__title">1. Install</h2>
            <Stack space="0.875rem">
              <p className="docs-prose">
                Skeletal ships as one package with React and Phosphor icons as peer dependencies.
                Pick your package manager — the choice is remembered across the docs.
              </p>
              <PmTabs />
              <p className="docs-prose docs-prose--muted">
                Peer dependencies: <code>react</code> and <code>react-dom</code> (^19.2.0), plus{" "}
                <code>@phosphor-icons/react</code> (^2.1.0) for icons.
              </p>
            </Stack>
          </section>

          <section className="docs-section" id="sec-styles">
            <h2 className="docs-section__title">2. Import the styles</h2>
            <Stack space="0.875rem">
              <p className="docs-prose">
                Import the stylesheet once at your app entry point, then import components from
                the package root.
              </p>
              <Box className="docs-example" border="1px solid var(--docs-border)" background="var(--docs-panel)" padding="0">
                <CodeBlock code={IMPORT_CODE} theme={effectiveTheme} />
              </Box>
            </Stack>
          </section>

          <section className="docs-section" id="sec-first-component">
            <h2 className="docs-section__title">3. Render a component</h2>
            <Stack space="0.875rem">
              <p className="docs-prose">
                That&apos;s it — every component is typed, themed by <code>--sk-*</code> tokens, and
                adapts to light or dark via <code>light-dark()</code>. Try the theme control in the
                header, or open the Themer to tweak tokens live.
              </p>
              <Box className="docs-example" border="1px solid var(--docs-border)" background="var(--docs-panel)" padding="0">
                <Box className="docs-demo" padding="1.25rem 1rem">
                  <Cluster>
                    <Button>Save changes</Button>
                    <Button variant="secondary">Preview</Button>
                    <Button variant="outline">Cancel</Button>
                  </Cluster>
                </Box>
              </Box>
            </Stack>
          </section>

          <section className="docs-section" id="sec-next">
            <h2 className="docs-section__title">Next steps</h2>
            <nav className="docs-pagination" aria-label="Next steps">
              <Link
                to="/docs/$docId"
                params={{ docId: "button" }}
                className="docs-pagination__item"
              >
                <span className="docs-pagination__label">
                  Components
                  <Icon name={ArrowRight} size={13} />
                </span>
                <span className="docs-pagination__name">Browse all components</span>
              </Link>
              <Link
                to="/docs/tokens"
                className="docs-pagination__item docs-pagination__item--next"
              >
                <span className="docs-pagination__label">
                  Reference
                  <Icon name={ArrowRight} size={13} />
                </span>
                <span className="docs-pagination__name">Explore design tokens</span>
              </Link>
            </nav>
          </section>
        </Stack>
      </Container>
    </Cluster>
  );
}
