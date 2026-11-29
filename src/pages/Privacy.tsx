import { Layout } from "@/components/Layout";
import { CONTACT_EMAIL } from "@/lib/constants";

const sections = [
  {
    heading: "Who we are",
    body: "ECOclean Cymru Ltd is responsible for any personal information you give us through this website.",
  },
  {
    heading: "What we collect",
    body: "When you send an enquiry we receive the details you enter: your name, phone number or email, postcode, the service you're interested in, your message, and any photos you attach.",
  },
  {
    heading: "Why we use it",
    body: "Only to reply to your enquiry, give you a quote and, if you book with us, arrange and carry out the work. We never sell your details or use them for marketing you haven't asked for.",
  },
  {
    heading: "Who else sees it",
    body: "Your enquiry is delivered to us by our form provider, Web3Forms, and the website is hosted by Vercel. They process data on our behalf and only to provide those services.",
  },
  {
    heading: "How long we keep it",
    body: "If you don't go ahead with a booking, we delete your enquiry within 12 months. If you become a customer, we keep what we need for as long as required for our records and legal obligations.",
  },
  {
    heading: "Cookies",
    body: "This website doesn't use tracking or advertising cookies, and we don't run analytics on you.",
  },
  {
    heading: "Your rights",
    body: "You can ask to see, correct or delete the information we hold about you at any time. If you're unhappy with how we've handled your data, you can complain to the Information Commissioner's Office (ico.org.uk).",
  },
];

export default function Privacy() {
  return (
    <Layout>
      <section className="bg-eco-charcoal py-20 md:py-24">
        <div className="container-wide mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="font-display text-5xl md:text-6xl font-light text-white leading-[0.95]">
            Privacy <em className="italic text-eco-gold/95">notice.</em>
          </h1>
          <p className="text-white/70 text-lg font-light mt-4">Last updated: November 2026</p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-narrow mx-auto space-y-8">
          {sections.map((section) => (
            <div key={section.heading}>
              <h2 className="font-heading text-xl font-semibold text-foreground mb-2">{section.heading}</h2>
              <p className="text-muted-foreground leading-relaxed">{section.body}</p>
            </div>
          ))}
          <div>
            <h2 className="font-heading text-xl font-semibold text-foreground mb-2">Contact us</h2>
            <p className="text-muted-foreground leading-relaxed">
              For any privacy question or request, email{" "}
              <a href={`mailto:${CONTACT_EMAIL}`} className="text-primary underline underline-offset-4">
                {CONTACT_EMAIL}
              </a>
              .
            </p>
          </div>
        </div>
      </section>
    </Layout>
  );
}
