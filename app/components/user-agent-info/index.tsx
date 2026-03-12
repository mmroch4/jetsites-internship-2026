import { useEffect } from "react";
import { UAParser } from "ua-parser-js";

export function UserAgentInfo() {
  useEffect(() => {
    const ua = window.navigator.userAgent;
    const parser = new UAParser(ua);

    const browser =
      parser.getBrowser().name?.toLowerCase().replaceAll(" ", "-") ||
      "unknown";
    const os =
      parser.getOS().name?.toLowerCase().replaceAll(" ", "-") ||
      "unknown";

    const html = window.document.documentElement;

    const classNamesToRemove = [];

    for (const c of [...html.classList]) {
      if (c.startsWith("ua-browser-") || c.startsWith("ua-os-")) {
        classNamesToRemove.push(c);
      }
    }

    html.classList.add(`ua-browser-${browser}`, `ua-os-${os}`);
  });

  return null;
}
