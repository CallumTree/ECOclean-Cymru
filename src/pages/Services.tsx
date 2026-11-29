import { Link, Navigate, useLocation, useParams } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { Layout } from "@/components/Layout";
import { services, tabs, type ServiceTab } from "@/lib/services";
import ecoFlatlay from "@/assets/stock/eco-flatlay.jpg";
import { Accent } from "@/components/Accent";

const legacyHashes: Record<string, ServiceTab> = {
  "#commercial": "business",
  "#construction-welfare": "business",
  "#domestic-residential": "homes",
};

// /services and old /services#section links land on the right tab.
export function ServicesRedirect() {
  const { hash } = useLocation();
  return <Navigate to={`/services/${legacyHashes[hash] ?? "business"}`} replace />;
}

export default function Services() {
  const { tab } = useParams();
  const current = tabs.find((t) => t.id === tab);
  if (!current) return <Navigate to="/services/business" replace />;
  const index = tabs.indexOf(current);

  return (
    <Layout>
      <section className="relative overflow-hidden bg-eco-charcoal">
        <img
          src={ecoFlatlay}
          alt=""
          width={1600}
          height={900}
          fetchPriority="high"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-eco-charcoal/70" />
        <div className="container-site relative py-10 md:py-16">
          <h1 className="text-4xl text-white md:text-5xl">
            Our <Accent onDark>services.</Accent>
          </h1>
        </div>
      </section>

      <div className="container-site pb-8 pt-6 md:pb-14 md:pt-8">

        <nav aria-label="Service type" className="relative grid grid-cols-2 rounded-lg border bg-muted p-1">
          <span
            aria-hidden="true"
            className="absolute inset-y-1 left-1 w-[calc(50%-0.25rem)] rounded-md bg-background shadow-sm transition-transform duration-[250ms] ease-out-expo motion-reduce:transition-none"
            style={{ transform: `translateX(${index * 100}%)` }}
          />
          {tabs.map((t) => (
            <Link
              key={t.id}
              to={`/services/${t.id}`}
              aria-current={t.id === current.id ? "page" : undefined}
              className={cn(
                "relative flex h-11 items-center justify-center rounded-md px-2 text-center text-ui font-medium transition-colors",
                t.id === current.id ? "text-primary" : "text-muted-foreground hover:text-foreground",
              )}
            >
              {t.label}
            </Link>
          ))}
        </nav>

        {current.note && <p className="mt-5 max-w-2xl text-muted-foreground">{current.note}</p>}

        <ul className="mt-5 divide-y rounded-lg border">
          {services
            .filter((s) => s.tab === current.id)
            .map((service) => (
              <li key={service.id}>
                <Link
                  to={`/quote?service=${service.id}`}
                  className="group flex items-center justify-between gap-4 p-5 transition-colors hover:bg-eco-tint"
                >
                  <span>
                    <span className="block font-heading text-xl font-semibold tracking-[-0.01em] text-foreground">{service.title}</span>
                    <span className="mt-1 block text-muted-foreground">{service.line}</span>
                  </span>
                  <span className="flex shrink-0 items-center gap-1 font-medium text-primary">
                    <span className="sr-only sm:not-sr-only">Get a quote</span>
                    <ChevronRight className="h-5 w-5" aria-hidden="true" />
                  </span>
                </Link>
              </li>
            ))}
        </ul>
      </div>
    </Layout>
  );
}
