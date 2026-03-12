import GlobalFooter from "@jetbrains/kotlin-web-site-ui/out/components/footer-compact";
import { ThemeProvider } from "@rescui/ui-contexts";

interface FooterProps {
  className?: string;
}

export function Footer(props: FooterProps) {
  return (
    <ThemeProvider theme="dark">
      <GlobalFooter {...props} />
    </ThemeProvider>
  );
}
