declare module "@jetbrains/kotlin-web-site-ui/out/components/header" {
  import { FC, ReactNode } from "react";

  export interface HeaderProps {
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
    className?: string;
  }

  const Header: FC<HeaderProps>;

  export default Header;
}

declare module "@jetbrains/kotlin-web-site-ui/out/components/footer-compact" {
  import { FC, ReactNode } from "react";

  export interface FooterProps {
    className?: string;
  }

  const Footer: FC<FooterProps>;
  export default Footer;
}
