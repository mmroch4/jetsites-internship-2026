import Button from "@rescui/button";
import { useTextStyles } from "@rescui/typography";
import { ThemeProvider } from "@rescui/ui-contexts";
import { ProgrammingLanguage } from "./programming-language";
import { cn } from "~/utils/cn";

import { Section } from "~/components/section";
import { Container } from "~/components/container";
const sections = [
  {
    title: <>A productive way to write server&#8209;side applications</>,
    description:
      "Compatible with the Java ecosystem. Use your favorite JVM frameworks and libraries.",
    buttonText: "Learn more",
    buttonLink: "/lp/server-side/",
    media: "youtube",
    youtubeId: "8xAH7RU0Y44",
  },
  {
    title: "Cross-platform layer for native applications",
    description: (
      <>
        Share application logic between web, mobile, and desktop platforms while
        keeping an experience native to users.
        <br />
        <br />
        Save time and get the benefit of unlimited access to features specific
        to these platforms.
      </>
    ),
    buttonText: "Learn about Kotlin Multiplatform",
    buttonLink: "/docs/multiplatform.html",
    media: "image",
  },
  {
    title: (
      <>
        Big, friendly and helpful
        <br />
        community
      </>
    ),
    description:
      "Kotlin has great support and many contributors in its fast-growing global community. " +
      "Enjoy the benefits of a rich ecosystem with a wide range of community libraries. " +
      "Help is never far away — consult extensive community resources or ask the Kotlin team directly.",
    buttonText: "Join the community",
    buttonLink: "/community/",
    media: "youtube",
    youtubeId: "JGvk4M0Rfxo",
  },
];

function YouTubeEmbed({ id }: { id: string }) {
  return (
    <div className="relative w-full h-0 pb-[56.25%]">
      <iframe
        width="560"
        height="315"
        frameBorder="0"
        allowFullScreen
        src={`https://www.youtube-nocookie.com/embed/${id}`}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        className="absolute top-0 left-0 w-full h-full"
      />
    </div>
  );
}

function WhyKotlinContent({ initialTabIndex }: { initialTabIndex: number }) {
  const textCn = useTextStyles();

  return (
    <Section className="pt-24" id="why-kotlin">
      <Container>
        <h2 className={textCn("rs-hero")}>Why Kotlin</h2>

        <ProgrammingLanguage initialTabIndex={initialTabIndex} />

        {sections.map((section, index) => (
          <div
            key={index}
            className="grid grid-cols-12 gap-8 mt-12 lg:mt-24"
          >
            <div className="col-span-12 lg:col-span-4">
              <h3 className={textCn("rs-h2")}>{section.title}</h3>

              <p className={cn(textCn("rs-text-2"), "mt-8")}>
                {section.description}
              </p>

              <div className="mt-8">
                <Button mode="outline" size="l" href={section.buttonLink}>
                  {section.buttonText}
                </Button>
              </div>
            </div>

            <div className="col-span-12 lg:col-span-8">
              {section.media === "youtube" && (
                <YouTubeEmbed id={section.youtubeId || ""} />
              )}

              {section.media === "image" && (
                <img
                  src={"/assets/images/home/multiplatform.svg"}
                  alt="Kotlin Multiplatform"
                  className="max-w-[650px] w-full block mx-auto my-0"
                />
              )}
            </div>
          </div>
        ))}
      </Container>
    </Section>
  );
}

export function WhyKotlinSection({ initialTabIndex }: { initialTabIndex: number }) {
  return (
    <ThemeProvider theme="light">
      <WhyKotlinContent initialTabIndex={initialTabIndex} />
    </ThemeProvider>
  );
}
