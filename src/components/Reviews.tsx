import { useCallback, useEffect, useLayoutEffect, useRef, useState, type SVGProps } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight, Star } from "lucide-react";
import { cn } from "@/lib/utils";
import { Accent } from "@/components/Accent";
import {
  GOOGLE_RATING,
  GOOGLE_REVIEW_COUNT,
  GOOGLE_REVIEWS_URL,
  GOOGLE_WRITE_REVIEW_URL,
  reviews,
} from "@/lib/reviews";

const ADVANCE_MS = 6000;

function Stars({ className }: { className?: string }) {
  return (
    <span role="img" aria-label="5 out of 5 stars" className={cn("flex gap-0.5", className)}>
      {Array.from({ length: 5 }, (_, i) => (
        <Star key={i} className="h-full w-auto fill-eco-gold text-eco-gold" strokeWidth={1} aria-hidden="true" />
      ))}
    </span>
  );
}

// Google's "G" mark, as shown next to reviews it hosts.
function GoogleMark(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 48 48" role="img" aria-label="Google review" {...props}>
      <path fill="#FFC107" d="M43.6 20.1H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3l5.7-5.7C34 6.1 29.3 4 24 4 13 4 4 13 4 24s9 20 20 20 20-9 20-20c0-1.3-.1-2.6-.4-3.9z" />
      <path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
      <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z" />
      <path fill="#1976D2" d="M43.6 20.1H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.6-.4-3.9z" />
    </svg>
  );
}

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(
    () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(query.matches);
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);
  return reduced;
}

function ReviewCard({ name, text, position }: { name: string; text: string; position: number }) {
  const textRef = useRef<HTMLParagraphElement>(null);
  const [expanded, setExpanded] = useState(false);
  const [clamped, setClamped] = useState(false);
  const textId = `review-${position}-text`;

  // Only offer "Read more" when the five-line clamp is actually cutting text.
  useLayoutEffect(() => {
    const el = textRef.current;
    if (!el) return;
    const measure = () => {
      if (!expanded) setClamped(el.scrollHeight > el.clientHeight + 1);
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, [expanded]);

  return (
    <li
      role="group"
      aria-roledescription="slide"
      aria-label={`Review ${position} of ${reviews.length}`}
      tabIndex={0}
      className="flex shrink-0 basis-[85%] snap-start rounded-lg outline-none focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring md:basis-[calc((100%-1rem)/2)] lg:basis-[calc((100%-2rem)/3)]"
    >
      <figure className="flex w-full flex-col rounded-lg border bg-background p-4 shadow-[0_1px_2px_hsl(var(--eco-charcoal)/0.04),0_6px_16px_-8px_hsl(var(--eco-charcoal)/0.12)] md:p-5">
        <div className="flex items-center justify-between">
          <Stars className="h-4" />
          <GoogleMark className="h-4 w-4" />
        </div>
        <blockquote className="mt-2">
          <p
            ref={textRef}
            id={textId}
            className={cn("text-[0.9375rem] leading-[1.5] text-foreground", !expanded && "line-clamp-5")}
          >
            {text}
          </p>
        </blockquote>
        <figcaption className="mt-auto flex items-center justify-between gap-3 pt-2">
          <span className="font-medium text-foreground">{name}</span>
          {(clamped || expanded) && (
            <button
              type="button"
              aria-expanded={expanded}
              aria-controls={textId}
              onClick={() => setExpanded((open) => !open)}
              className="-my-2.5 inline-flex min-h-11 items-center text-ui font-medium text-primary underline-offset-4 hover:underline"
            >
              {expanded ? "Show less" : "Read more"}
            </button>
          )}
        </figcaption>
      </figure>
    </li>
  );
}

export function Reviews() {
  const trackRef = useRef<HTMLUListElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const reduced = usePrefersReducedMotion();
  const [index, setIndex] = useState(0);
  const [stops, setStops] = useState(reviews.length);
  const [autoplay, setAutoplay] = useState(true);
  const [inView, setInView] = useState(false);

  const cards = () => [...(trackRef.current?.children ?? [])] as HTMLElement[];

  const goTo = useCallback(
    (target: number) => {
      const track = trackRef.current;
      const [first] = cards();
      const card = cards()[target];
      if (!track || !first || !card) return;
      track.scrollTo({ left: card.offsetLeft - first.offsetLeft, behavior: reduced ? "auto" : "smooth" });
    },
    [reduced],
  );

  // Work out which card leads the row, and how many snap stops the row has
  // (one per card on a phone, fewer when two or three cards share the row).
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    let frame = 0;
    const measure = () => {
      const [first, second] = cards();
      if (!first || !second) return;
      const step = second.offsetLeft - first.offsetLeft;
      const gap = step - first.offsetWidth;
      const visible = Math.max(1, Math.floor((track.clientWidth + gap) / step + 0.05));
      const lastStop = reviews.length - visible;
      const atEnd = track.scrollLeft >= track.scrollWidth - track.clientWidth - 2;
      setStops(lastStop + 1);
      setIndex(atEnd ? lastStop : Math.min(lastStop, Math.round(track.scrollLeft / step)));
    };
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(measure);
    };
    measure();
    track.addEventListener("scroll", onScroll, { passive: true });
    const observer = new ResizeObserver(measure);
    observer.observe(track);
    return () => {
      cancelAnimationFrame(frame);
      track.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);

  // Only advance while the reviews are on screen.
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.6 });
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!autoplay || reduced || !inView) return;
    const timer = window.setTimeout(() => {
      if (!document.hidden) goTo(index + 1 >= stops ? 0 : index + 1);
    }, ADVANCE_MS);
    return () => window.clearTimeout(timer);
  }, [autoplay, reduced, inView, index, stops, goTo]);

  // Any sign of the visitor taking part stops auto-advance for good.
  const stop = () => setAutoplay(false);

  const step = (direction: 1 | -1) => {
    stop();
    goTo(Math.min(stops - 1, Math.max(0, index + direction)));
  };

  const arrowClass =
    "inline-flex h-11 w-11 items-center justify-center rounded-full border bg-background text-primary transition-colors hover:border-primary aria-disabled:cursor-default aria-disabled:border-border aria-disabled:text-muted-foreground/40";

  return (
    <section ref={sectionRef} aria-labelledby="reviews-heading" className="container-site pb-8 md:pb-12">
      <div className="flex items-end justify-between gap-4">
        <div>
          <h2 id="reviews-heading" className="text-2xl text-foreground md:text-3xl">
            What customers <Accent>say</Accent>
          </h2>
          <p className="mt-1 flex items-center gap-2 text-ui text-muted-foreground">
            <Stars className="h-4" />
            <span>
              <span className="font-medium text-foreground">{GOOGLE_RATING}</span> on Google · {GOOGLE_REVIEW_COUNT} reviews
            </span>
          </p>
        </div>
        <div className="hidden gap-2 md:flex">
          <button
            type="button"
            aria-label="Previous reviews"
            aria-controls="reviews-track"
            aria-disabled={index === 0}
            onClick={() => step(-1)}
            className={arrowClass}
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            aria-label="Next reviews"
            aria-controls="reviews-track"
            aria-disabled={index >= stops - 1}
            onClick={() => step(1)}
            className={arrowClass}
          >
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div
        aria-roledescription="carousel"
        aria-label="Customer reviews"
        className="mt-2.5"
        onPointerEnter={stop}
        onPointerDown={stop}
        onTouchStart={stop}
        onWheel={stop}
        onKeyDown={stop}
        onFocus={stop}
      >
        {/* The padding keeps card shadows and focus rings clear of the scroll clip; the negative margin gives the space back. */}
        <ul
          ref={trackRef}
          id="reviews-track"
          className="-mx-4 -my-3 flex snap-x snap-mandatory scroll-px-4 gap-3 overflow-x-auto overscroll-x-contain px-4 py-3 [scrollbar-width:none] sm:-mx-6 sm:scroll-px-6 sm:px-6 md:mx-0 md:scroll-px-0 md:gap-4 md:px-0 [&::-webkit-scrollbar]:hidden"
        >
          {reviews.map((review, i) => (
            <ReviewCard key={review.name} {...review} position={i + 1} />
          ))}
        </ul>

        <div className="mt-2 flex flex-col gap-2 md:mt-3 md:flex-row md:items-center md:justify-between">
          <div className="-ml-1 flex">
            {Array.from({ length: stops }, (_, i) => (
              <button
                key={i}
                type="button"
                aria-label={`Go to review ${i + 1}`}
                aria-current={i === index ? "true" : undefined}
                onClick={() => {
                  stop();
                  goTo(i);
                }}
                className="group -my-2 inline-flex h-8 w-6 items-center justify-center"
              >
                <span
                  className={cn(
                    "block h-1.5 rounded-full transition-[width,background-color] duration-300 ease-out-expo motion-reduce:transition-none",
                    i === index ? "w-4 bg-primary" : "w-1.5 bg-primary/25 group-hover:bg-primary/50",
                  )}
                />
              </button>
            ))}
          </div>
          <p className="flex flex-wrap gap-x-4 text-ui font-medium md:gap-x-6">
            <a
              href={GOOGLE_REVIEWS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="-my-1.5 inline-flex min-h-9 items-center gap-0.5 text-primary underline underline-offset-4"
            >
              Read all reviews on Google
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
            <a
              href={GOOGLE_WRITE_REVIEW_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="-my-1.5 inline-flex min-h-9 items-center gap-0.5 text-primary underline underline-offset-4"
            >
              Leave a review
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
