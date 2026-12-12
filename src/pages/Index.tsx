import { Link } from "react-router-dom";
import { ChevronRight, IdCard, MessageCircle, ShieldCheck, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Layout } from "@/components/Layout";
import { whatsappLink } from "@/lib/constants";
import { tabs, type ServiceTab } from "@/lib/services";
import { useWipeIn } from "@/hooks/useWipeIn";
import ovenBefore from "@/assets/real-photos/oven-before.jpg";
import ovenAfter from "@/assets/real-photos/oven-after.jpg";
import pubBar from "@/assets/real-photos/pub-bar.jpg";
import bathroomAfter from "@/assets/real-photos/bathroom-after.jpg";
import heroKitchen from "@/assets/stock/hero-kitchen.jpg";
import buildingSite from "@/assets/stock/building-site.jpg";
import holidayLet from "@/assets/stock/holiday-let.jpg";
import { Accent } from "@/components/Accent";
import { Reviews } from "@/components/Reviews";
import { GOOGLE_RATING } from "@/lib/reviews";

const tabImages: Record<ServiceTab, string> = { business: buildingSite, homes: holidayLet };

const photos: Photo[] = [
  { src: ovenBefore, alt: "Oven interior before cleaning, covered in burnt-on grease", label: "Before" },
  { src: ovenAfter, alt: "The same oven after cleaning", label: "After", wipe: true },
  { src: pubBar, alt: "Pub bar and seating area after a clean" },
  { src: bathroomAfter, alt: "Bathroom with shower and toilet after a clean" },
];

type Photo = { src: string; alt: string; label?: string; wipe?: boolean };

function PhotoTile({ photo }: { photo: Photo }) {
  const wipeRef = useWipeIn<HTMLDivElement>();
  return (
    <li className="overflow-hidden rounded-md bg-muted">
      <div ref={photo.wipe ? wipeRef : undefined} data-wipe={photo.wipe || undefined} className="relative">
        <img
          src={photo.src}
          alt={photo.alt}
          // A fully clipped image never counts as visible, so a lazy one would never load.
          loading={photo.wipe ? "eager" : "lazy"}
          className="aspect-square w-full object-cover"
        />
        {photo.label && (
          <span className="absolute left-2 top-2 rounded bg-eco-charcoal/85 px-2 py-0.5 text-sm font-medium text-white">
            {photo.label}
          </span>
        )}
      </div>
    </li>
  );
}

export default function Index() {
  return (
    <Layout>
      <section className="relative overflow-hidden bg-eco-tint">
        <img
          src={heroKitchen}
          alt=""
          width={1600}
          height={1066}
          fetchPriority="high"
          className="absolute inset-0 h-full w-full object-cover object-[75%_center]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-eco-tint/80 lg:bg-transparent lg:bg-gradient-to-r lg:from-eco-tint lg:from-50% lg:via-eco-tint/85 lg:via-65% lg:to-eco-tint/0"
        />
        <div className="container-site relative py-10 md:py-28">
          <h1 className="text-[2.5rem] leading-[1.05] text-foreground md:text-6xl">
            Cleaning in <Accent>Pembrokeshire.</Accent>
          </h1>
          <p className="mt-3 text-lg text-muted-foreground md:text-xl">Businesses, holiday lets and homes.</p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg" className="sm:min-w-56">
              <Link to="/quote">Get a quote</Link>
            </Button>
            <Button asChild size="lg" variant="secondary" className="sm:min-w-56">
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer">
                <MessageCircle aria-hidden="true" />
                WhatsApp
              </a>
            </Button>
          </div>

          <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-base font-medium text-foreground">
            {[
              { label: "Fully insured", Icon: ShieldCheck, iconClass: "text-primary" },
              { label: "DBS checked", Icon: IdCard, iconClass: "text-primary" },
              { label: `${GOOGLE_RATING} on Google`, Icon: Star, iconClass: "fill-eco-gold text-eco-gold" },
            ].map(({ label, Icon, iconClass }) => (
              <li key={label} className="flex items-center gap-2 whitespace-nowrap">
                <Icon className={`h-5 w-5 shrink-0 ${iconClass}`} strokeWidth={2} aria-hidden="true" />
                {label}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="container-site grid gap-3 py-8 sm:grid-cols-2 md:py-12">
        {tabs.map((tab) => (
          <Link
            key={tab.id}
            to={`/services/${tab.id}`}
            className="group flex overflow-hidden rounded-lg border bg-background transition-colors hover:border-primary sm:flex-col"
          >
            <img
              src={tabImages[tab.id]}
              alt=""
              loading="lazy"
              className="w-24 shrink-0 object-cover sm:aspect-[16/9] sm:w-full"
            />
            <span className="flex flex-1 items-center justify-between gap-4 p-5 sm:items-start">
              <span>
                <span className="block font-heading text-xl font-semibold tracking-[-0.01em] text-foreground">{tab.label}</span>
                <span className="mt-1 block text-muted-foreground">{tab.intro}</span>
              </span>
              <ChevronRight className="h-5 w-5 shrink-0 self-center text-primary" aria-hidden="true" />
            </span>
          </Link>
        ))}
      </section>

      <section className="container-site pb-8 md:pb-12">
        <div className="border-l-2 border-eco-gold pl-5">
          <h2 className="text-2xl text-foreground md:text-3xl">
            Meet <Accent>Leanne</Accent>
          </h2>
          <p className="mt-2 max-w-2xl leading-relaxed text-muted-foreground">
            I'm Leanne, owner of ECOclean Cymru. I'm based in Pembrokeshire and do the cleaning myself, so the person you
            speak to is the person who turns up. Eco-friendly products come as standard.
          </p>
        </div>
      </section>

      <Reviews />

      <section className="container-site pb-10 md:pb-16" aria-labelledby="work-heading">
        <h2 id="work-heading" className="text-2xl text-foreground md:text-3xl">
          Photos from <Accent>real jobs</Accent>
        </h2>
        <ul className="mt-4 grid grid-cols-2 gap-2 md:grid-cols-4 md:gap-3">
          {photos.map((photo) => (
            <PhotoTile key={photo.src} photo={photo} />
          ))}
        </ul>
      </section>
    </Layout>
  );
}
