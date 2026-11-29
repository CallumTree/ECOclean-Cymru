import { useEffect, useRef, useState, type FormEvent } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Loader2, Mail, MessageCircle, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Layout } from "@/components/Layout";
import { cn } from "@/lib/utils";
import { OTHER_SERVICE, services } from "@/lib/services";
import { Accent } from "@/components/Accent";
import {
  CONTACT_EMAIL,
  PHONE_HREF,
  WEB3FORMS_ACCESS_KEY,
  WHATSAPP_DISPLAY_NUMBER,
  whatsappLink,
} from "@/lib/constants";

const options = [...services.map(({ id, title }) => ({ id, title })), OTHER_SERVICE];

const steps = ["Send your details", "Leanne gets in touch", "You get a quote"];

const labelClass = "mb-1.5 block font-medium text-foreground";

const SEND_TIMEOUT_MS = 15000;

type SendError = "offline" | "timeout" | "busy" | "failed";

const sendErrorText: Record<SendError, string> = {
  offline: "You're offline, so that didn't send. Your details are still here: send again once you're connected, or",
  timeout: "That's taking too long to send. Your details are still here: try again, or",
  busy: "Too many tries in a short time, so that didn't send. Wait a minute and try again, or",
  failed: "Sorry, that didn't send. Your details are still here: try again, or",
};

type FieldErrors = { name?: string; contact?: string };

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function contactError(value: string) {
  if (!value) return "Enter a phone number or email so Leanne can reply.";
  const digits = value.replace(/\D/g, "").length;
  const looksLikePhone = /^[+\d\s().-]+$/.test(value) && digits >= 10 && digits <= 15;
  if (!EMAIL.test(value) && !looksLikePhone) {
    return "That doesn't look like a phone number or email. Check it so Leanne can reply.";
  }
}

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-1.5 text-ui font-medium text-destructive">
      {message}
    </p>
  );
}

export default function Quote() {
  const [params] = useSearchParams();
  const preselected = options.some((o) => o.id === params.get("service")) ? params.get("service")! : "";
  const [service, setService] = useState(preselected);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [sendError, setSendError] = useState<SendError>("failed");
  const thanksRef = useRef<HTMLHeadingElement>(null);
  const [errors, setErrors] = useState<FieldErrors>({});

  useEffect(() => {
    if (status === "sent") thanksRef.current?.focus();
  }, [status]);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "sending") return;
    const form = new FormData(e.currentTarget);
    const name = String(form.get("name")).trim();
    const contact = String(form.get("contact")).trim();

    const found: FieldErrors = {
      name: name ? undefined : "Enter your name.",
      contact: contactError(contact),
    };
    setErrors(found);
    const firstInvalid = (["name", "contact"] as const).find((field) => found[field]);
    if (firstInvalid) {
      document.getElementById(firstInvalid)?.focus();
      return;
    }

    const payload = new FormData();
    payload.append("access_key", WEB3FORMS_ACCESS_KEY);
    // Web3Forms rejects any submission where this hidden honeypot is ticked.
    if (form.get("botcheck")) payload.append("botcheck", "on");
    payload.append("subject", `New enquiry from ${name} — ecocleancymru.com`);
    payload.append("from_name", "ECOclean Cymru website");
    payload.append("service", options.find((o) => o.id === service)?.title ?? "Not specified");
    payload.append("postcode", String(form.get("postcode")).trim().toUpperCase());
    payload.append("name", name);
    payload.append("phone_or_email", contact);
    payload.append("message", String(form.get("details")).trim());

    if (!navigator.onLine) {
      setSendError("offline");
      setStatus("error");
      return;
    }

    setStatus("sending");
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), SEND_TIMEOUT_MS);
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: payload,
        signal: controller.signal,
      });
      if (response.status === 429) throw new Error("busy");
      const result = await response.json();
      if (!result.success) throw new Error(result.message);
      setStatus("sent");
    } catch (error) {
      setSendError(
        controller.signal.aborted
          ? "timeout"
          : !navigator.onLine
            ? "offline"
            : error instanceof Error && error.message === "busy"
              ? "busy"
              : "failed",
      );
      setStatus("error");
    } finally {
      window.clearTimeout(timer);
    }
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

        {status === "sent" ? (
          <div role="status" className="rise-in mt-6 rounded-lg border p-6">
            <h2 ref={thanksRef} tabIndex={-1} className="text-2xl text-foreground focus:outline-none">
              Thanks, that's sent.
            </h2>
            <p className="mt-2 text-muted-foreground">Leanne will be in touch about your quote.</p>
            <Button asChild variant="secondary" className="mt-5">
              <Link to="/">Back to home</Link>
            </Button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
            <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" aria-hidden="true" />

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
              <Input id="postcode" name="postcode" autoComplete="postal-code" maxLength={10} className="max-w-[12rem] uppercase" />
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
                aria-invalid={!!errors.name}
                aria-describedby={errors.name ? "name-error" : undefined}
                onInput={() => errors.name && setErrors((prev) => ({ ...prev, name: undefined }))}
              />
              <FieldError id="name-error" message={errors.name} />
            </div>

            <div>
              <label htmlFor="contact" className={labelClass}>
                Phone or email
              </label>
              <Input
                id="contact"
                name="contact"
                autoComplete="tel"
                required
                maxLength={255}
                aria-invalid={!!errors.contact}
                aria-describedby={errors.contact ? "contact-error" : undefined}
                onInput={() => errors.contact && setErrors((prev) => ({ ...prev, contact: undefined }))}
              />
              <FieldError id="contact-error" message={errors.contact} />
            </div>

            <div>
              <label htmlFor="details" className={labelClass}>
                Details <span className="font-normal text-muted-foreground">(optional)</span>
              </label>
              <Textarea id="details" name="details" maxLength={1000} placeholder="Size of the place, how often, any dates" />
            </div>

            {status === "error" && (
              <p role="alert" className="rounded-md border border-destructive p-3 text-destructive">
                {sendErrorText[sendError]}{" "}
                <a href={PHONE_HREF} className="font-medium underline underline-offset-4">
                  call {WHATSAPP_DISPLAY_NUMBER}
                </a>{" "}
                or{" "}
                <a
                  href={whatsappLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium underline underline-offset-4"
                >
                  message on WhatsApp
                </a>
                .
              </p>
            )}

            <Button
              type="submit"
              size="lg"
              className="w-full disabled:opacity-100 sm:w-auto sm:min-w-56"
              disabled={status === "sending"}
            >
              {status === "sending" ? (
                <>
                  <Loader2 className="animate-spin motion-reduce:animate-none" aria-hidden="true" />
                  Sending…
                </>
              ) : (
                "Send"
              )}
            </Button>

            <p>
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center font-medium text-primary underline underline-offset-4"
              >
                Got photos? Send them on WhatsApp
              </a>
            </p>
          </form>
        )}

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
