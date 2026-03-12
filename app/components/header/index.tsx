import GlobalHeader from "@jetbrains/kotlin-web-site-ui/out/components/header";
import { SEARCH_CONFIG, type SearchConfig } from "~config/index";
import { getRelease } from "~/data/get-release";

const LATEST_RELEASE_URL = getRelease().latest.url;

interface HeaderProps {
  currentUrl?: string;
  currentTitle?: string;
  className?: string;
  darkHeader?: boolean;
  productWebUrl?: string;
  hasBorder?: boolean;
  hasSearch?: boolean;
  searchConfig?: SearchConfig;
  dropdownTheme?: "light" | "dark";
  isPlayground?: boolean;
  isUrlActive?: boolean;
}

export function Header({
  hasSearch = false,
  darkHeader = false,
  hasBorder = false,
  dropdownTheme = "dark",
  productWebUrl = LATEST_RELEASE_URL,
  searchConfig = SEARCH_CONFIG,
  ...props
}: HeaderProps) {
  return (
    <GlobalHeader
      productWebUrl={productWebUrl}
      hasSearch={hasSearch}
      searchConfig={searchConfig}
      darkHeader={darkHeader}
      hasBorder={hasBorder}
      dropdownTheme={dropdownTheme}
      {...props}
    />
  );
}
