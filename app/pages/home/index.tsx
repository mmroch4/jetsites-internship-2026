import { Footer } from "~/components/footer";
import type { Route } from "./+types";
import { HeaderSection } from "~/blocks/home/hero";
import { LatestFromKotlinSection } from "~/blocks/home/latest-from-kotlin";
import { StartSection } from "~/blocks/home/start";
import { UsageSection } from "~/blocks/home/usage";
import { WhyKotlinSection } from "~/blocks/home/why-kotlin";
import { Header } from "~/components/header";
import { tabs } from "~/blocks/home/why-kotlin/programming-language/data";

export function loader() {
  return { initialTabIndex: Math.floor(Math.random() * tabs.length) };
}

export default function HomePage({ loaderData }: Route.ComponentProps) {
  return (
    <>
      <Header currentUrl="/" className="header-module__border-rule" />
      <main className="bg-kotlin-dark">
        <HeaderSection />
        <LatestFromKotlinSection />
        <WhyKotlinSection initialTabIndex={loaderData.initialTabIndex} />
        <UsageSection />
        <StartSection />
      </main>
      <Footer />
    </>
  );
}
