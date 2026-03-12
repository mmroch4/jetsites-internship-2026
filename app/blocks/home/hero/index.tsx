import Button from "@rescui/button";
import { useTextStyles } from "@rescui/typography";
import { cn } from "~/utils/cn";

import { Section } from "~/components/section";
import { Container } from "~/components/container";
import { ThemeProvider } from "@rescui/ui-contexts";
import { Cards } from "./cards";
function HeaderContent() {
  const textCn = useTextStyles();

  return (
    <Section className="pt-24 bg-transparent">
      <Container>
        <h1 className={textCn("rs-hero")}>
          A modern programming language that makes developers happier
        </h1>

        <div className="mt-8 flex gap-4 flex-col lg:flex-row">
          <div>
            <Button size="l" href="/docs/getting-started.html">
              Get started
            </Button>

            <Button
              mode="outline"
              size="l"
              href="/#why-kotlin"
              className="ml-4"
            >
              Why Kotlin
            </Button>
          </div>

          <div className="flex items-center gap-2">
            <img src={"/assets/images/jetbrains-logo.svg"} alt="JetBrains Logo" />

            <p className={textCn("rs-text-2")}>
              Developed by{" "}
              <a
                className={textCn("rs-link")}
                href="https://www.jetbrains.com/"
              >
                JetBrains
              </a>{" "}
              & Open-source{" "}
              <a
                className={textCn("rs-link")}
                href="https://github.com/JetBrains/kotlin/graphs/contributors"
              >
                Contributors
              </a>
            </p>
          </div>
        </div>

        <Cards />

        <p className={cn(textCn("rs-text-2"), "mt-4")}>
          <a className={textCn("rs-link")} href="/docs/multiplatform.html">
            Multiplatform for Other Platforms
          </a>
          {", "}
          <a
            className={textCn("rs-link")}
            href="/docs/data-science-overview.html"
          >
            Data Science
          </a>
        </p>
      </Container>
    </Section>
  );
}

export function HeaderSection() {
  return (
    <ThemeProvider theme="dark">
      <HeaderContent />
    </ThemeProvider>
  );
}
