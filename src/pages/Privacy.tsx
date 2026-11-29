import { Layout } from "@/components/Layout";
import { COMPANY, CONTACT_EMAIL } from "@/lib/constants";
import { Accent } from "@/components/Accent";

const sections = [
  {
    heading: "Who we are",
    body: [
      `${COMPANY.tradingName} is a trading name of ${COMPANY.legalName}, registered in ${COMPANY.registeredIn}, company no. ${COMPANY.number}. Registered office: ${COMPANY.registeredOffice}. ${COMPANY.legalName} is responsible for the personal information described here.`,
    ],
  },
  {
    heading: "What we collect",
    body: [
      "Through the quote form: the service you choose, your postcode, name, phone number or email, and any details you add.",
      "If you call, email or message us on WhatsApp: whatever you send, including any photos.",
    ],
  },
  {
    heading: "Why we use it, and our lawful basis",
    body: [
      "To reply to you, give you a quote and, if you book, arrange and carry out the work. The lawful basis is taking steps at your request before a contract, and then performing that contract.",
      "To keep the business and tax records the law requires. The lawful basis is legal obligation.",
      "We never sell your details or send you marketing you haven't asked for.",
    ],
  },
  {
    heading: "Who else handles it",
    body: [
      "Web3Forms delivers quote form messages to our inbox. Google provides our email. WhatsApp handles any messages you send that way. Cloudflare hosts this website and processes basic technical information, such as your IP address, to deliver and protect it.",
      "Each of them handles your information to provide that service, under their own data protection terms, and some may process it outside the UK.",
    ],
  },
  {
    heading: "How long we keep it",
    body: [
      "If you don't go ahead with a booking, we delete your enquiry within 12 months. If you become a customer, we keep what we need for as long as our records and legal obligations require.",
    ],
  },
  {
    heading: "Cookies",
    body: ["This website doesn't use tracking or advertising cookies, and doesn't run analytics."],
  },
  {
    heading: "Your rights",
    body: [
      "You can ask to see the information we hold about you, and ask us to correct it, delete it or stop using it.",
    ],
  },
];

export default function Privacy() {
  return (
    <Layout>
      <div className="container-site max-w-2xl py-8 md:py-14">
        <h1 className="text-4xl text-foreground md:text-5xl">
          Privacy <Accent>notice</Accent>
        </h1>
        <p className="mt-2 text-muted-foreground">Last updated November 2026</p>

        <div className="mt-8 space-y-7">
          {sections.map((section) => (
            <section key={section.heading}>
              <h2 className="text-xl text-foreground">{section.heading}</h2>
              {section.body.map((paragraph) => (
                <p key={paragraph} className="mt-2 leading-relaxed text-muted-foreground">
                  {paragraph}
                </p>
              ))}
            </section>
          ))}

          <section>
            <h2 className="text-xl text-foreground">Requests and complaints</h2>
            <p className="mt-2 leading-relaxed text-muted-foreground">
              Email{" "}
              <a href={`mailto:${CONTACT_EMAIL}`} className="font-medium text-primary underline underline-offset-4">
                {CONTACT_EMAIL}
              </a>{" "}
              with any request or complaint about how we've handled your information. We'll acknowledge it within 30
              days, look into it and tell you the outcome.
            </p>
            <p className="mt-2 leading-relaxed text-muted-foreground">
              If you're still unhappy, you can complain to the Information Commissioner's Office at ico.org.uk.
            </p>
          </section>
        </div>
      </div>
    </Layout>
  );
}
