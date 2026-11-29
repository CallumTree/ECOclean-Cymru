import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { canonicalUrl, notFoundMeta, pages } from "@/lib/seo";

function setMeta(selector: string, content: string) {
  document.querySelector(selector)?.setAttribute("content", content);
}

// Keeps the head in step with in-app navigation; first loads already get the
// right tags from the per-page HTML written at build time.
export function Seo() {
  const { pathname } = useLocation();

  useEffect(() => {
    const meta = pages[pathname];
    const { title, description } = meta ?? notFoundMeta;

    document.title = title;
    setMeta('meta[name="description"]', description);
    setMeta('meta[property="og:title"]', title);
    setMeta('meta[property="og:description"]', description);
    setMeta('meta[name="twitter:title"]', title);
    setMeta('meta[name="twitter:description"]', description);

    let robots = document.querySelector<HTMLMetaElement>('meta[name="robots"]');
    if (meta) {
      robots?.remove();
      document.querySelector('link[rel="canonical"]')?.setAttribute("href", canonicalUrl(pathname));
      setMeta('meta[property="og:url"]', canonicalUrl(pathname));
    } else if (!robots) {
      robots = document.createElement("meta");
      robots.name = "robots";
      robots.content = "noindex";
      document.head.appendChild(robots);
    }
  }, [pathname]);

  return null;
}
