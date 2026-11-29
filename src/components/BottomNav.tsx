import { useEffect, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { FileText, Home, LayoutList, Phone } from "lucide-react";
import { cn } from "@/lib/utils";
import { PHONE_HREF } from "@/lib/constants";

const itemClass = (active: boolean) =>
  cn(
    "relative flex flex-col items-center justify-center gap-1 text-xs font-medium",
    active ? "text-primary before:absolute before:inset-x-6 before:top-0 before:h-0.5 before:bg-eco-gold" : "text-muted-foreground",
  );

const isTextField = (el: EventTarget | null) =>
  el instanceof HTMLElement && el.matches("input:not([type=radio]):not([type=checkbox]), textarea, select");

export function BottomNav() {
  const { pathname } = useLocation();
  const [typing, setTyping] = useState(false);

  // Phone keyboards push fixed bars up over the field being typed in, so hide it then.
  useEffect(() => {
    const onFocusIn = (e: FocusEvent) => setTyping(isTextField(e.target));
    const onFocusOut = () => setTyping(false);
    document.addEventListener("focusin", onFocusIn);
    document.addEventListener("focusout", onFocusOut);
    return () => {
      document.removeEventListener("focusin", onFocusIn);
      document.removeEventListener("focusout", onFocusOut);
    };
  }, []);

  return (
    <nav
      aria-label="Main"
      className={cn(
        "fixed inset-x-0 bottom-0 z-40 border-t bg-background pb-[env(safe-area-inset-bottom)] md:hidden",
        typing && "hidden",
      )}
    >
      <div className="grid h-[var(--bottom-bar)] grid-cols-4">
        <NavLink to="/" end className={({ isActive }) => itemClass(isActive)}>
          <Home className="h-5 w-5" aria-hidden="true" />
          Home
        </NavLink>
        <NavLink to="/services/business" className={() => itemClass(pathname.startsWith("/services"))}>
          <LayoutList className="h-5 w-5" aria-hidden="true" />
          Services
        </NavLink>
        <NavLink to="/quote" className={({ isActive }) => itemClass(isActive)}>
          <FileText className="h-5 w-5" aria-hidden="true" />
          Quote
        </NavLink>
        <a href={PHONE_HREF} className={itemClass(false)}>
          <Phone className="h-5 w-5" aria-hidden="true" />
          Call
        </a>
      </div>
    </nav>
  );
}
