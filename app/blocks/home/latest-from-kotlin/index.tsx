import Button from "@rescui/button";
import { useTextStyles } from "@rescui/typography";
import { cn } from "~/utils/cn";

import { newsData } from "./data";
import { Section } from "~/components/section";
import { Container } from "~/components/container";
import { ThemeProvider } from "@rescui/ui-contexts";
function LatestFromKotlinContent() {
  const textCn = useTextStyles();

  return (
    <Section className="bg-transparent pt-24">
      <Container>
        <h2 className={textCn("rs-h1")}>Latest from Kotlin</h2>

        <div className="mt-8">
          <a
            href="https://blog.jetbrains.com/kotlin/2022/04/kotlin-1-6-20-released/"
            target="_blank"
            rel="noopener noreferrer"
            className="block text-[0px] leading-0"
          >
            <picture>
              <source
                media="(max-width: 537px)"
                srcSet={"/assets/images/home/banners/kotlin-1.6.20-mobile.png"}
              />
              <img
                src={"/assets/images/home/banners/kotlin-1.6.20.png"}
                alt="Kotlin 1.6.20 released"
                width="100%"
              />
            </picture>
          </a>
        </div>

        <div className="grid grid-cols-12 gap-8 mt-8">
          {newsData.map((news, index) => (
            <div key={index} className="col-span-12 md:col-span-6 lg:col-span-3">
              <p className={textCn("rs-text-3")}>{news.tag}</p>

              <h3 className={cn(textCn("rs-text-2"), "mt-2")}>
                <a
                  href={news.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={textCn("rs-link", { external: true })}
                >
                  {news.title}
                </a>
              </h3>
            </div>
          ))}
        </div>

        <div className="flex justify-center mt-8">
          <Button
            mode="outline"
            size="l"
            href="https://blog.jetbrains.com/kotlin/"
            target="_blank"
          >
            Kotlin blog
          </Button>
        </div>
      </Container>
    </Section>
  );
}

export function LatestFromKotlinSection() {
  return (
    <ThemeProvider theme="dark">
      <LatestFromKotlinContent />
    </ThemeProvider>
  );
}
