import { Link, NavLink, useLocation } from "react-router-dom";
import { Phone } from "lucide-react";
import { cn } from "@/lib/utils";
import { PHONE_HREF, WHATSAPP_DISPLAY_NUMBER } from "@/lib/constants";
import logo from "@/assets/logo-mark.png";
import { Accent } from "@/components/Accent";

const linkClass = ({ isActive }: { isActive: boolean }) =>
  cn(
    "relative inline-flex h-11 items-center px-3 text-ui font-medium transition-colors hover:text-primary",
    isActive
      ? "text-primary after:absolute after:inset-x-3 after:-bottom-0.5 after:h-0.5 after:bg-eco-gold"
      : "text-muted-foreground",
  );

export function Header() {
  const { pathname } = useLocation();

  return (
    <header className="border-b bg-background md:sticky md:top-0 md:z-40">
      <div className="container-site flex h-16 items-center justify-between">
        <Link to="/" className="flex items-center gap-2.5" aria-label="ECOclean Cymru home">
          <img src={logo} alt="" width={44} height={44} className="h-11 w-11" />
          <span className="font-heading text-xl font-semibold tracking-[-0.01em] text-foreground">
            ECO<span className="font-medium text-primary">clean</span> <Accent>Cymru</Accent>
          </span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
          <NavLink to="/" end className={linkClass}>
            Home
          </NavLink>
          <NavLink to="/services/business" className={() => linkClass({ isActive: pathname.startsWith("/services") })}>
            Services
          </NavLink>
          <NavLink to="/quote" className={linkClass}>
            Quote
          </NavLink>
          <a href={PHONE_HREF} className="ml-3 inline-flex h-11 items-center gap-2 px-3 font-medium text-primary hover:underline">
            <Phone className="h-4 w-4" aria-hidden="true" />
            Call {WHATSAPP_DISPLAY_NUMBER}
          </a>
        </nav>
      </div>
    </header>
  );
}
