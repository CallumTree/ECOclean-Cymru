import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

// The one accented word in a heading: gold serif italic. Bright gold is only
// legible on dark backgrounds; the deep gold passes contrast on light ones.
export function Accent({ children, onDark = false }: { children: ReactNode; onDark?: boolean }) {
  return (
    <em
      className={cn(
        "font-accent text-[1.1em] font-normal italic leading-none tracking-normal",
        onDark ? "text-eco-gold" : "text-eco-gold-deep",
      )}
    >
      {children}
    </em>
  );
}
