import { useLayoutEffect, useRef } from "react";

// Gentler than ease-out-expo so the edge visibly travels instead of snapping.
const STROKE = "cubic-bezier(0.25, 1, 0.5, 1)";

// Wipes the element in from the left the first time half of it is on screen.
// Content stays visible if scripts or IntersectionObserver are missing, and an
// element already half visible at load is left alone rather than re-hidden.
export function useWipeIn<T extends HTMLElement>() {
  const ref = useRef<T>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined" || !el.animate) return;

    const rect = (el.parentElement ?? el).getBoundingClientRect();
    const visible = Math.min(rect.bottom, window.innerHeight) - Math.max(rect.top, 0);
    if (visible >= rect.height / 2) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const hidden: Keyframe = reduced ? { opacity: 0 } : { clipPath: "inset(0 100% 0 0)" };
    const shown: Keyframe = reduced ? { opacity: 1 } : { clipPath: "inset(0 0% 0 0)" };
    const reset = () => {
      el.style.clipPath = "";
      el.style.opacity = "";
    };

    Object.assign(el.style, hidden);
    // Chrome reports a fully clipped element as never intersecting, so watch its container.
    const watched = el.parentElement ?? el;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        // Wait (briefly) for the photo so the wipe never reveals an empty tile.
        const img = el.querySelector("img");
        const ready = Promise.race([
          img ? img.decode().catch(() => undefined) : Promise.resolve(),
          new Promise((resolve) => setTimeout(resolve, 1500)),
        ]);
        ready.then(() => {
          reset();
          el.animate([hidden, shown], { duration: reduced ? 300 : 600, easing: STROKE });
        });
      },
      { threshold: 0.5 },
    );
    observer.observe(watched);

    return () => {
      observer.disconnect();
      reset();
    };
  }, []);

  return ref;
}
