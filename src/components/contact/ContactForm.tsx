"use client";

import { useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import { ArrowUpRight, CheckCircle2, MessageCircle } from "lucide-react";

import {
  contactServices,
  isContactService,
  type ContactService,
} from "@/config/contact";
import { whatsappLink } from "@/lib/contact-links";
import { inquirySchema } from "@/lib/inquiry-schema";

type Draft = {
  name: string;
  email: string;
  phone: string;
  service: ContactService | "";
  location: string;
  project: string;
  message: string;
  website: string;
};

function ContactFields({
  initialService,
  initialProject,
}: {
  initialService: ContactService | "";
  initialProject: string;
}) {
  const emptyDraft: Draft = {
    name: "",
    email: "",
    phone: "",
    service: initialService,
    location: "",
    project: initialProject,
    message: "",
    website: "",
  };
  const [draft, setDraft] = useState<Draft>(emptyDraft);
  const [pending, setPending] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [success, setSuccess] = useState<{
    reference: string;
    acknowledgementAccepted: boolean;
  } | null>(null);

  function change<K extends keyof Draft>(key: K, value: Draft[K]) {
    setDraft((old) => ({ ...old, [key]: value }));
  }

  const message = [
    "Hello NUOVO, I would like to discuss a project.",
    draft.name.trim() && `Name: ${draft.name.trim()}`,
    draft.service && `Service: ${draft.service}`,
    draft.location.trim() && `Location: ${draft.location.trim()}`,
    draft.project.trim() && `Design reference: ${draft.project.trim()}`,
    draft.message.trim() && `Project brief: ${draft.message.trim()}`,
    success && `Inquiry reference: ${success.reference}`,
  ]
    .filter(Boolean)
    .join("\n");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending || success) return;
    setErrorMessage("");
    const parsed = inquirySchema.safeParse(draft);
    if (!parsed.success) {
      setErrorMessage(
        parsed.error.issues[0]?.message ?? "Please check your details.",
      );
      return;
    }

    setPending(true);
    try {
      const response = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      const body = await response.json();
      if (!response.ok || !body.ok) {
        setErrorMessage(
          typeof body.message === "string"
            ? body.message
            : "Could not send your inquiry. Please try WhatsApp.",
        );
        return;
      }
      setSuccess({
        reference: body.reference,
        acknowledgementAccepted: Boolean(body.acknowledgementAccepted),
      });
    } catch {
      setErrorMessage(
        "Connection failed. Please try again or contact NUOVO on WhatsApp.",
      );
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="nuovo-contact-form-wrap">
      <h2 id="inquiry-title">
        Tell us about <em>your project.</em>
      </h2>
      {success ? (
        <div className="nuovo-inquiry-success" role="status">
          <CheckCircle2 size={28} aria-hidden="true" />
          <h3>Inquiry received</h3>
          <p>
            Your inquiry was accepted by our email service. Reference:{" "}
            <strong>{success.reference}</strong>.
          </p>
          <p>
            {success.acknowledgementAccepted
              ? "A confirmation email has also been accepted for delivery. Please check your inbox or spam folder."
              : "The confirmation email could not be sent, but your inquiry was accepted."}
          </p>
          <a
            className="nuovo-contact-whatsapp"
            href={whatsappLink(message)}
            target="_blank"
            rel="noopener noreferrer"
          >
            <MessageCircle size={19} aria-hidden="true" /> Continue on WhatsApp
          </a>
          <button
            type="button"
            className="nuovo-contact-reset"
            onClick={() => {
              setSuccess(null);
              setDraft(emptyDraft);
            }}
          >
            Send another inquiry
          </button>
        </div>
      ) : (
        <form
          className="nuovo-contact-form"
          onSubmit={submit}
          aria-labelledby="inquiry-title"
        >
          <div className="nuovo-contact-fields">
            <label>
              Full name{" "}
              <input
                id="name"
                name="name"
                autoComplete="name"
                required
                minLength={2}
                maxLength={100}
                value={draft.name}
                onChange={(e) => change("name", e.target.value)}
              />
            </label>
            <label>
              Email address{" "}
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                maxLength={254}
                value={draft.email}
                onChange={(e) => change("email", e.target.value)}
              />
            </label>
            <label>
              Phone / WhatsApp{" "}
              <span className="nuovo-contact-optional">(optional)</span>
              <input
                id="phone"
                name="phone"
                type="tel"
                autoComplete="tel"
                maxLength={32}
                value={draft.phone}
                onChange={(e) => change("phone", e.target.value)}
              />
            </label>
            <label>
              Project location{" "}
              <span className="nuovo-contact-optional">(optional)</span>
              <input
                id="location"
                name="location"
                maxLength={120}
                value={draft.location}
                onChange={(e) => change("location", e.target.value)}
              />
            </label>
            <label className="nuovo-contact-full">
              Select a service
              <select
                id="service"
                name="service"
                required
                value={draft.service}
                onChange={(e) =>
                  change(
                    "service",
                    isContactService(e.target.value) ? e.target.value : "",
                  )
                }
              >
                <option value="" disabled>
                  Choose a service
                </option>
                {contactServices.map((service) => (
                  <option value={service} key={service}>
                    {service}
                  </option>
                ))}
              </select>
            </label>
            {draft.project && (
              <p className="nuovo-inquiry-project nuovo-contact-full">
                Design reference: <strong>{draft.project}</strong>
              </p>
            )}
            <label className="nuovo-contact-full">
              Project brief
              <textarea
                id="message"
                name="message"
                required
                rows={4}
                minLength={10}
                maxLength={1500}
                value={draft.message}
                onChange={(e) => change("message", e.target.value)}
                placeholder="Tell us what you have in mind…"
              />
            </label>
            <div aria-hidden="true" className="nuovo-contact-honeypot">
              <label>
                Website
                <input
                  name="website"
                  autoComplete="off"
                  tabIndex={-1}
                  value={draft.website}
                  onChange={(e) => change("website", e.target.value)}
                />
              </label>
            </div>
          </div>
          <p className="nuovo-contact-privacy">
            By submitting, you agree that NUOVO may use your details to respond
            to this inquiry. Do not include sensitive financial or
            identification information.
          </p>
          {errorMessage && (
            <p className="nuovo-contact-error" role="alert">
              {errorMessage}
            </p>
          )}
          <div className="nuovo-contact-actions">
            <button
              className="nuovo-contact-submit"
              type="submit"
              disabled={pending}
            >
              {pending ? "Sending inquiry…" : "Send inquiry"}{" "}
              <ArrowUpRight size={18} aria-hidden="true" />
            </button>
            <a
              className="nuovo-contact-whatsapp"
              href={whatsappLink(message)}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle size={18} aria-hidden="true" /> WhatsApp instead
            </a>
          </div>
        </form>
      )}
    </div>
  );
}

export default function ContactForm() {
  const query = useSearchParams();
  const requested = query.get("service") || "";
  const normalized =
    requested === "A+ Construction Services" ||
    requested === "Construction Services"
      ? "A+ Constructions Services"
      : requested;
  const initialService = isContactService(normalized) ? normalized : "";
  const initialProject = (query.get("project") || "")
    .replace(/[\r\n]/g, " ")
    .slice(0, 120);
  return (
    <ContactFields
      key={`${initialService}|${initialProject}`}
      initialService={initialService}
      initialProject={initialProject}
    />
  );
}
