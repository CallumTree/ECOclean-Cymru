import { Link } from "react-router-dom";
import { COMPANY, FACEBOOK_URL, TIKTOK_URL } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="border-t bg-muted">
      <div className="container-site space-y-4 py-8 text-sm text-muted-foreground">
        <p className="max-w-3xl leading-relaxed">
          {COMPANY.tradingName} is a trading name of {COMPANY.legalName}. Registered in {COMPANY.registeredIn}, company no.{" "}
          {COMPANY.number}. Registered office: {COMPANY.registeredOffice}.
        </p>
        <ul className="flex flex-wrap gap-x-6 font-medium text-foreground">
          <li>
            <a
              href={FACEBOOK_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center underline-offset-4 hover:underline"
            >
              Facebook
            </a>
          </li>
          <li>
            <a
              href={TIKTOK_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center underline-offset-4 hover:underline"
            >
              TikTok
            </a>
          </li>
          <li>
            <Link to="/privacy" className="inline-flex min-h-11 items-center underline-offset-4 hover:underline">
              Privacy
            </Link>
          </li>
        </ul>
      </div>
    </footer>
  );
}
