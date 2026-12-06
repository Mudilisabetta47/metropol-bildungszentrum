import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { trackEvent } from "@/lib/analytics";

export function AnalyticsClickTracking() {
  const location = useLocation();

  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      const anchor = (event.target as HTMLElement).closest<HTMLAnchorElement>("a[href]");
      if (!anchor) return;
      const href = anchor.getAttribute("href") || "";
      if (href.startsWith("tel:")) trackEvent("phone_click", { source_path: location.pathname });
      if (/https?:\/\/(wa\.me|api\.whatsapp\.com)/.test(href)) trackEvent("whatsapp_click", { source_path: location.pathname });
    };
    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, [location.pathname]);

  return null;
}
