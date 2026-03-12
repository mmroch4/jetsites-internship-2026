import { useEffect, useLayoutEffect, useState } from "react";
import Button from "@rescui/button";
import { useTextStyles } from "@rescui/typography";
import { cardCn } from "@rescui/card";
import { ThemeProvider } from "@rescui/ui-contexts";
import { cn } from "~/utils/cn";

import { testimonials } from "./data";

import { Section } from "~/components/section";
import { Container } from "~/components/container";

function UsageSectionContent() {
  const textCn = useTextStyles();

  // true -> name | false -> default
  const [sortByName, setSortByName] = useState<boolean>(false);

  useLayoutEffect(() => {
    const savedOrder = localStorage.getItem("kotlin-testimonials-order");

    setSortByName(savedOrder === "name");
  }, []);
  
  useEffect(() => {
    localStorage.setItem("kotlin-testimonials-order", sortByName ? "name" : "default");
  }, [sortByName]);

  const sortedTestimonials = sortByName
    ? [...testimonials].sort((a, b) => a.company.localeCompare(b.company))
    : testimonials;

  function handleChangeSortOrder() {
    const next = !sortByName;

    setSortByName(next);
  }

  return (
    <Section className="pt-24">
      <Container>
        <h2 className={textCn("rs-hero")}>Kotlin Usage Highlights</h2>

        <div className="mt-4 flex justify-end">
          <Button mode="outline" size="s" onClick={handleChangeSortOrder}>
            Sort: {sortByName ? "A-Z" : "Default"}
          </Button>
        </div>

        <div className="grid grid-cols-12 gap-4 mt-12">
          {sortedTestimonials.map((item, index) => (
            <a
              key={index}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                cardCn({ theme: "light", mode: "classic", isClickable: true }),
                "col-span-12 md:col-span-6 lg:col-span-4 flex flex-col justify-between h-40 md:h-48",
              )}
            >
              {/* TODO: REFACTOR THE COMPANY LOGO INDIVIDUAL BEHAVIOR */}
              <img
                src={item.logo}
                alt={item.company}
                className={cn("h-12 w-auto object-contain object-left", {
                  "py-2.5": item.company === "Spring",
                })}
              />
              <p className={cn(textCn("rs-text-2"), "mt-2")}>
                {item.text}
              </p>
            </a>
          ))}
        </div>
      </Container>
    </Section>
  );
}

export function UsageSection() {
  return (
    <ThemeProvider theme="light">
      <UsageSectionContent />
    </ThemeProvider>
  );
}
