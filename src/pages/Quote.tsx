import { useState, type MouseEvent } from "react";
import { useSearchParams } from "react-router-dom";
import { Mail, MessageCircle, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Layout } from "@/components/Layout";
import { cn } from "@/lib/utils";
import { OTHER_SERVICE, services } from "@/lib/services";
import { Accent } from "@/components/Accent";
import { CONTACT_EMAIL, PHONE_HREF, WHATSAPP_DISPLAY_NUMBER, whatsappLink } from "@/lib/constants";

const options = [...services.map(({ id, title }) => ({ id, title })), OTHER_SERVICE];

const steps = ["Fill this in", "Send it on WhatsApp", "Leanne replies with a quote"];

const labelClass = "mb-1.5 block font-medium text-foreground";

type Fields = { service: string; postcode: string; name: string; details: string };

/** The enquiry as Leanne will read it, leaving out any line that's blank. */
function quoteMessage({ service, postcode, name, details }: Fields) {
  const lines = [
    ["Service", service],
    ["Postcode", postcode.toUpperCase()],
    ["Name", name],
    ["Details", details],
  ]
    .filter(([, value]) => value)
    .map(([label, value]) => `${label}: ${value}`);
  return ["Hi Leanne, quote request from the website.", ...lines].join("\n");
}

function mailtoLink(fields: Fields) {
  const subject = fields.service ? `Quote request: ${fields.service}` : "Quote request";
  // Mail clients expect CRLF line breaks in a mailto body.
  const body = quoteMessage(fields).replace(/\n/g, "\r\n");
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export default function Quote() {
  const [params] = useSearchParams();
  const preselected = options.some((o) => o.id === params.get("service")) ? params.get("service")! : "";
  const [service, setService] = useState(preselected);
  const [postcode, setPostcode] = useState("");
  const [name, setName] = useState("");
  const [details, setDetails] = useState("");
  const [nameError, setNameError] = useState(false);

  const fields: Fields = {
    service: options.find((o) => o.id === service)?.title ?? "",
    postcode: postcode.trim(),
    name: name.trim(),
    details: details.trim(),
  };

  // Both links are built as you type; this only stops them opening without a name.
  const requireName = (e: MouseEvent<HTMLAnchorElement>) => {
    if (fields.name) return;
    e.preventDefault();
    setNameError(true);
    document.getElementById("name")?.focus();
  };

  return (
    <Layout>
      <div className="container-site max-w-2xl py-6 md:py-14">
        <h1 className="text-4xl text-foreground md:text-5xl">
          Get a <Accent>quote</Accent>
        </h1>

        <ol className="mt-4 grid grid-cols-3 gap-2 text-sm text-foreground">
          {steps.map((step, i) => (
            <li key={step} className="flex flex-col gap-1 rounded-lg bg-eco-tint px-3 py-2.5">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary text-xs font-semibold text-primary-foreground">
                {i + 1}
              </span>
              <span className="font-medium leading-snug">{step}</span>
            </li>
          ))}
        </ol>

        <form onSubmit={(e) => e.preventDefault()} noValidate className="mt-5 space-y-4">
          <fieldset>
            <legend className={labelClass}>What needs cleaning?</legend>
            <div className="flex flex-wrap gap-2">
              {options.map((option) => (
                <label key={option.id} className="cursor-pointer">
                  <input
                    type="radio"
                    name="service"
                    value={option.id}
                    checked={service === option.id}
                    onChange={() => setService(option.id)}
                    className="peer sr-only"
                  />
                  <span
                    className={cn(
                      "inline-flex min-h-11 items-center rounded-full border border-input px-3.5 py-2 text-ui text-foreground transition-colors peer-checked:border-primary peer-checked:bg-primary peer-checked:text-primary-foreground peer-focus-visible:ring-2 peer-focus-visible:ring-ring peer-focus-visible:ring-offset-1",
                      option.id === preselected && "carried-over",
                    )}
                  >
                    {option.title}
                  </span>
                </label>
              ))}
            </div>
          </fieldset>

          <div>
            <label htmlFor="postcode" className={labelClass}>
              Postcode
            </label>
            <Input
              id="postcode"
              name="postcode"
              autoComplete="postal-code"
              maxLength={10}
              value={postcode}
              onChange={(e) => setPostcode(e.target.value)}
              className="max-w-[12rem] uppercase"
            />
          </div>

          <div>
            <label htmlFor="name" className={labelClass}>
              Name
            </label>
            <Input
              id="name"
              name="name"
              autoComplete="name"
              required
              maxLength={100}
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (nameError) setNameError(false);
              }}
              aria-invalid={nameError}
              aria-describedby={nameError ? "name-error" : undefined}
            />
            {nameError && (
              <p id="name-error" className="mt-1.5 text-ui font-medium text-destructive">
                Enter your name.
              </p>
            )}
          </div>

          <div>
            <label htmlFor="details" className={labelClass}>
              Details <span className="font-normal text-muted-foreground">(optional)</span>
            </label>
            <Textarea
              id="details"
              name="details"
              maxLength={1000}
              placeholder="Size of the place, how often, any dates"
              value={details}
              onChange={(e) => setDetails(e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <Button asChild size="lg" className="w-full sm:w-auto sm:min-w-56">
              <a href={whatsappLink(quoteMessage(fields))} target="_blank" rel="noopener noreferrer" onClick={requireName}>
                <MessageCircle aria-hidden="true" />
                Send on WhatsApp
              </a>
            </Button>
            <p>
              <a
                href={mailtoLink(fields)}
                onClick={requireName}
                className="inline-flex min-h-11 items-center font-medium text-primary underline underline-offset-4"
              >
                No WhatsApp? Email instead
              </a>
            </p>
            <p className="text-muted-foreground">
              Or copy the address: <span className="select-all font-medium text-foreground">{CONTACT_EMAIL}</span>
            </p>
          </div>

          <p className="text-muted-foreground">You can add photos in the WhatsApp chat.</p>
        </form>

        <section aria-label="Other ways to get in touch" className="mt-6 space-y-3 border-t pt-5">
          <ul className="flex flex-wrap gap-x-6 font-medium">
            <li>
              <a href={PHONE_HREF} className="inline-flex min-h-11 items-center gap-3 text-primary hover:underline">
                <Phone className="h-5 w-5" aria-hidden="true" />
                {WHATSAPP_DISPLAY_NUMBER}
              </a>
            </li>
            <li>
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-3 text-primary hover:underline">
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
                WhatsApp
              </a>
            </li>
            <li>
              <a href={`mailto:${CONTACT_EMAIL}`} className="inline-flex min-h-11 items-center gap-3 break-all text-primary hover:underline">
                <Mail className="h-5 w-5 shrink-0" aria-hidden="true" />
                {CONTACT_EMAIL}
              </a>
            </li>
          </ul>
          <p className="text-muted-foreground">Covering Haverfordwest, Milford Haven, Pembroke, Tenby, Narberth and nearby.</p>
          <p className="text-sm text-muted-foreground">
            Please give at least 24 hours' notice to cancel or rearrange. Cancellations with less than 24 hours' notice may
            incur a fee.
          </p>
        </section>
      </div>
    </Layout>
  );
}
