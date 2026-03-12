import { useState } from "react";
import Button from "@rescui/button";
import { useTextStyles } from "@rescui/typography";
import { TabList, Tab, TabSeparator } from "@rescui/tab-list";
import { cn } from "~/utils/cn";
import { tabs } from "./data";

import hljs from "highlight.js/lib/core";
import kotlin from "highlight.js/lib/languages/kotlin";

hljs.registerLanguage("kotlin", kotlin);

export function ProgrammingLanguage({ initialTabIndex }: { initialTabIndex: number }) {
  const textCn = useTextStyles();

  const [activeIndex, setActiveIndex] = useState(initialTabIndex);

  const highlightedCode = hljs.highlight(tabs[activeIndex].code, {
    language: "kotlin",
  }).value;
  
  return (
    <div className="grid grid-cols-12 gap-8 mt-12 lg:mt-24">
      <div className="col-span-12 lg:col-span-4">
        <h3 className={textCn("rs-h2")}>
          Modern, concise and safe programming language
        </h3>

        <p className={cn(textCn("rs-text-2"), "mt-8")}>
          Easy to pick up, so you can create powerful applications immediately.
        </p>

        <div className="mt-8">
          <Button mode="outline" size="l" href="/docs/getting-started.html">
            Get started
          </Button>
        </div>
      </div>

      <div className="col-span-12 lg:col-span-8">
        <TabList value={activeIndex} onChange={(v) => setActiveIndex(v)}>
          {tabs.map((tab, i) => (
            <Tab key={i}>{tab.title}</Tab>
          ))}
        </TabList>

        <TabSeparator />

        <pre className="mt-4 p-6 bg-kotlin-code-bg overflow-x-auto text-sm leading-6 rounded-b-lg font-mono">
          <code
            className="hljs"
            dangerouslySetInnerHTML={{ __html: highlightedCode }}
          />
        </pre>
      </div>
    </div>
  );
}
