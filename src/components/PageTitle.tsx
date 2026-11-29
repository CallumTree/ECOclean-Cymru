import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const SITE = "ECOclean Cymru";

const titles: Record<string, string> = {
  "/": `${SITE} | Professional Cleaning Services Pembrokeshire`,
  "/services": `Cleaning Services | ${SITE}`,
  "/faqs": `FAQs | ${SITE}`,
  "/about": `About Us | ${SITE}`,
  "/contact": `Get a Free Quote | ${SITE}`,
  "/pricing": `Instant Estimate | ${SITE}`,
};

export function PageTitle() {
  const { pathname } = useLocation();

  useEffect(() => {
    document.title = titles[pathname] ?? `Page Not Found | ${SITE}`;
  }, [pathname]);

  return null;
}
