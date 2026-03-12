import Button from "@rescui/button";
import { useTextStyles } from "@rescui/typography";
import { ThemeProvider } from "@rescui/ui-contexts";
import { cn } from "~/utils/cn";

import { Section } from "~/components/section";
import { Container } from "~/components/container";

function StartSectionContent() {
  const textCn = useTextStyles();

  return (
    <Section className="start-section">
      <Container>
        <p className={textCn("rs-text-2")}>How about to try?</p>

        <div className="grid grid-cols-12 mt-12">
          <h2 className={cn(textCn("rs-hero"), "col-span-12 lg:col-span-10")}>
            Start using Kotlin today!
            <br />
            Build your first app in your favorite IDE
          </h2>
        </div>

        <div className="mt-12">
          <Button mode="rock" size="l" href="/docs/getting-started.html">
            Get started
          </Button>
        </div>
      </Container>
    </Section>
  );
}

export function StartSection() {
  return (
    <ThemeProvider theme="dark">
      <StartSectionContent />
    </ThemeProvider>
  );
}
