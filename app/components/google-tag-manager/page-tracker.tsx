import type { GTMPageViewEvent } from "~types/google-tag-manager";
import { useEffect } from "react";
import { useLocation } from "react-router";

export function GTMPageTracker() {
  const location = useLocation();

  useEffect(() => {
    window.dataLayer = window.dataLayer || [];

    const pageViewEvent: GTMPageViewEvent = {
      event: "page_view",
      page_path: location.pathname,
      page_title: document.title,
    };

    window.dataLayer.push(pageViewEvent);
  }, [location]);

  return null;
}
