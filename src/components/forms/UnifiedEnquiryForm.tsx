"use client";

import React, { useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  CheckCircle2,
  AlertCircle,
  Send,
  MessageCircle,
  Copy,
  Check,
  Mail,
} from "lucide-react";
import {
  ENQUIRY_TYPE_OPTIONS,
  enquirySubmissionSchema,
  normalizeEnquiryTypeParam,
} from "@/lib/validation";
import { buildWhatsappUrl, getWhatsappContextPreview } from "@/lib/whatsapp";
import { trackAnalyticsEvent } from "@/lib/analytics";
import type { EnquiryType } from "@/types/cms";

interface UnifiedEnquiryFormProps {
  whatsappNumber?: string;
  officialEmail?: string;
  sourcePage?: string;
  defaultType?: EnquiryType;
}

export function UnifiedEnquiryForm({
  whatsappNumber,
  officialEmail,
  sourcePage = "/contact",
  defaultType,
}: UnifiedEnquiryFormProps) {
  const searchParams = useSearchParams();
  const queryType = searchParams.get("type");

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [organisation, setOrganisation] = useState("");
  const [selectedOverride, setSelectedOverride] = useState<{
    forQuery: string | null;
    value: EnquiryType;
  } | null>(null);

  const enquiryType: EnquiryType =
    selectedOverride && selectedOverride.forQuery === queryType
      ? selectedOverride.value
      : queryType
        ? normalizeEnquiryTypeParam(queryType)
        : (defaultType ?? "general");

  const [message, setMessage] = useState("");
  const [websiteHoneypot, setWebsiteHoneypot] = useState("");

  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submittedState, setSubmittedState] = useState<{
    mode: "endpoint" | "static_summary";
    formattedSummary: string;
    whatsappUrl: string | null;
    mailtoUrl: string | null;
  } | null>(null);
  const [copiedSummary, setCopiedSummary] = useState(false);
  const [copiedContext, setCopiedContext] = useState(false);

  const directWhatsappUrl = buildWhatsappUrl(
    whatsappNumber,
    enquiryType,
    organisation || undefined
  );
  const contextPreview = getWhatsappContextPreview(enquiryType);
  const selectedOption = ENQUIRY_TYPE_OPTIONS.find((item) => item.value === enquiryType);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setFieldErrors({});
    setFormError(null);

    const payload = {
      name,
      email,
      phone,
      organisation,
      enquiryType,
      message,
      sourcePage,
      websiteHoneypot,
    };

    const clientCheck = enquirySubmissionSchema.safeParse(payload);
    if (!clientCheck.success) {
      const nextErrors: Record<string, string> = {};
      for (const issue of clientCheck.error.issues) {
        const key = String(issue.path[0] ?? "form");
        if (!nextErrors[key]) {
          nextErrors[key] = issue.message;
        }
      }
      setFieldErrors(nextErrors);
      setFormError("Please review the highlighted fields before continuing.");
      return;
    }

    // Honeypot check: avoid exposing spam trap
    if (websiteHoneypot.trim().length > 0) {
      setSubmittedState({
        mode: "static_summary",
        formattedSummary: "Enquiry received.",
        whatsappUrl: null,
        mailtoUrl: null,
      });
      return;
    }

    const typeLabel = selectedOption?.label ?? enquiryType;
    const formattedSummary = [
      `Helping Hands Enquiry — ${typeLabel}`,
      `Name: ${clientCheck.data.name}`,
      `Email: ${clientCheck.data.email}`,
      `Phone / WhatsApp: ${clientCheck.data.phone}`,
      `Organisation: ${clientCheck.data.organisation || "Not specified"}`,
      `Source Page: ${sourcePage}`,
      ``,
      `Details:`,
      clientCheck.data.message,
    ].join("\n");

    const formEndpoint = process.env.NEXT_PUBLIC_FORM_ENDPOINT?.trim();

    if (formEndpoint) {
      setSubmitting(true);
      try {
        const res = await fetch(formEndpoint, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            name: clientCheck.data.name,
            email: clientCheck.data.email,
            phone: clientCheck.data.phone,
            organisation: clientCheck.data.organisation,
            enquiryType: typeLabel,
            message: clientCheck.data.message,
            sourcePage,
          }),
        });

        if (!res.ok) {
          setFormError("Unable to send enquiry to the configured endpoint. Please try again.");
          return;
        }
      } catch {
        setFormError("Network error while sending your enquiry. Please try again.");
        return;
      } finally {
        setSubmitting(false);
      }
    }

    const fullWhatsappUrl = buildWhatsappUrl(
      whatsappNumber,
      enquiryType,
      `${clientCheck.data.name}${clientCheck.data.organisation ? ` — ${clientCheck.data.organisation}` : ""}: ${clientCheck.data.message}`
    );

    const mailtoUrl = officialEmail
      ? `mailto:${officialEmail}?subject=${encodeURIComponent(
          `[Helping Hands] ${typeLabel} — ${clientCheck.data.name}`
        )}&body=${encodeURIComponent(formattedSummary)}`
      : null;

    trackAnalyticsEvent("enquiry_submitted", {
      enquiry_type: enquiryType,
      source_page: sourcePage,
    });

    setSubmittedState({
      mode: formEndpoint ? "endpoint" : "static_summary",
      formattedSummary,
      whatsappUrl: fullWhatsappUrl,
      mailtoUrl,
    });

    setName("");
    setEmail("");
    setPhone("");
    setOrganisation("");
    setMessage("");
    setWebsiteHoneypot("");
  };

  const handleCopyContext = async () => {
    try {
      await navigator.clipboard.writeText(contextPreview);
      setCopiedContext(true);
      window.setTimeout(() => setCopiedContext(false), 2000);
    } catch {
      // Clipboard blocked in restricted context
    }
  };

  const handleCopySummary = async () => {
    if (!submittedState) return;
    try {
      await navigator.clipboard.writeText(submittedState.formattedSummary);
      setCopiedSummary(true);
      window.setTimeout(() => setCopiedSummary(false), 2000);
    } catch {
      // Clipboard blocked in restricted context
    }
  };

  return (
    <div className="glass-card p-6 sm:p-8">
      <div className="border-b border-white/10 pb-5">
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#C084FC]">
          Structured Enquiry Router
        </p>
        <h2 className="mt-2 font-heading text-2xl font-bold text-[#F8FAFC]">
          Prepare or Send an Institutional Enquiry
        </h2>
        <p className="mt-2 text-sm text-[#A1A1AA]">{selectedOption?.description}</p>
      </div>

      {submittedState && (
        <div
          role="status"
          aria-live="polite"
          className="mt-6 rounded-xl border border-[#10B981]/35 bg-[#10B981]/10 p-4 text-sm text-[#F8FAFC]"
        >
          <div className="flex items-start gap-3">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 stroke-[1.75] text-[#10B981]" />
            <div className="flex-1">
              <p className="font-semibold text-[#10B981]">
                {submittedState.mode === "endpoint"
                  ? "Enquiry Sent Successfully"
                  : "Enquiry Validated & Ready to Dispatch"}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#F8FAFC]">
                {submittedState.mode === "endpoint"
                  ? "Thank you for contacting Helping Hands. Your enquiry has been submitted."
                  : "Your structured enquiry is validated and formatted below. Copy it or send directly via email or WhatsApp once official channels are active."}
              </p>

              <pre className="mt-3 overflow-x-auto whitespace-pre-wrap rounded-lg border border-white/10 bg-[#0B0B0F] p-3 font-mono text-[11px] text-[#A1A1AA]">
                {submittedState.formattedSummary}
              </pre>

              <div className="mt-3 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={handleCopySummary}
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-white/15 bg-[#13131A] px-3.5 py-1.5 text-xs font-medium text-[#F8FAFC] hover:border-[#A855F7]"
                >
                  {copiedSummary ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#10B981]" />
                      <span>Copied Enquiry</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 text-[#C084FC]" />
                      <span>Copy Formatted Enquiry</span>
                    </>
                  )}
                </button>

                {submittedState.mailtoUrl && (
                  <a
                    href={submittedState.mailtoUrl}
                    className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-[#7C3AED] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#A855F7]"
                  >
                    <Mail className="h-3.5 w-3.5" />
                    <span>Open Email Draft</span>
                  </a>
                )}

                {submittedState.whatsappUrl && (
                  <a
                    href={submittedState.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      trackAnalyticsEvent("whatsapp_clicked", { enquiry_type: enquiryType })
                    }
                    className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-[#10B981] px-3.5 py-1.5 text-xs font-semibold text-[#0B0B0F] hover:opacity-90"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    <span>Send via WhatsApp</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {formError && (
        <div
          role="alert"
          className="mt-6 flex items-start gap-3 rounded-xl border border-[#EF4444]/40 bg-[#EF4444]/10 p-4 text-sm text-[#F8FAFC]"
        >
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 stroke-[1.75] text-[#EF4444]" />
          <span>{formError}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
        {/* Hidden Honeypot Anti-Spam Field */}
        <div className="sr-only" aria-hidden="true">
          <label htmlFor="websiteHoneypot">Leave this field blank</label>
          <input
            id="websiteHoneypot"
            name="websiteHoneypot"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={websiteHoneypot}
            onChange={(e) => setWebsiteHoneypot(e.target.value)}
          />
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="enquiry-name" className="block text-sm font-medium text-[#F8FAFC]">
              Full Name <span className="text-[#EF4444]">*</span>
            </label>
            <input
              id="enquiry-name"
              name="name"
              type="text"
              required
              autoComplete="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              aria-invalid={Boolean(fieldErrors.name)}
              aria-describedby={fieldErrors.name ? "enquiry-name-error" : undefined}
              placeholder="Your full name"
              className="mt-2 min-h-[46px] w-full rounded-[10px] border border-white/15 bg-[#13131A] px-3.5 py-2.5 text-sm text-[#F8FAFC] placeholder:text-[#A1A1AA]/60 focus:border-[#A855F7] focus:outline-none"
            />
            {fieldErrors.name && (
              <p id="enquiry-name-error" className="mt-1.5 text-xs text-[#EF4444]">
                {fieldErrors.name}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="enquiry-email" className="block text-sm font-medium text-[#F8FAFC]">
              Email Address <span className="text-[#EF4444]">*</span>
            </label>
            <input
              id="enquiry-email"
              name="email"
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              aria-invalid={Boolean(fieldErrors.email)}
              aria-describedby={fieldErrors.email ? "enquiry-email-error" : undefined}
              placeholder="name@institution.edu"
              className="mt-2 min-h-[46px] w-full rounded-[10px] border border-white/15 bg-[#13131A] px-3.5 py-2.5 text-sm text-[#F8FAFC] placeholder:text-[#A1A1AA]/60 focus:border-[#A855F7] focus:outline-none"
            />
            {fieldErrors.email && (
              <p id="enquiry-email-error" className="mt-1.5 text-xs text-[#EF4444]">
                {fieldErrors.email}
              </p>
            )}
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="enquiry-phone" className="block text-sm font-medium text-[#F8FAFC]">
              Phone / WhatsApp Number <span className="text-[#EF4444]">*</span>
            </label>
            <input
              id="enquiry-phone"
              name="phone"
              type="tel"
              required
              autoComplete="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              aria-invalid={Boolean(fieldErrors.phone)}
              aria-describedby={fieldErrors.phone ? "enquiry-phone-error" : undefined}
              placeholder="+91 98XXXXXXXX"
              className="mt-2 min-h-[46px] w-full rounded-[10px] border border-white/15 bg-[#13131A] px-3.5 py-2.5 text-sm text-[#F8FAFC] placeholder:text-[#A1A1AA]/60 focus:border-[#A855F7] focus:outline-none"
            />
            {fieldErrors.phone && (
              <p id="enquiry-phone-error" className="mt-1.5 text-xs text-[#EF4444]">
                {fieldErrors.phone}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="enquiry-org" className="block text-sm font-medium text-[#F8FAFC]">
              Organisation / Institution / Startup
            </label>
            <input
              id="enquiry-org"
              name="organisation"
              type="text"
              autoComplete="organization"
              value={organisation}
              onChange={(e) => setOrganisation(e.target.value)}
              aria-invalid={Boolean(fieldErrors.organisation)}
              placeholder="Hospital, school, college, or startup name"
              className="mt-2 min-h-[46px] w-full rounded-[10px] border border-white/15 bg-[#13131A] px-3.5 py-2.5 text-sm text-[#F8FAFC] placeholder:text-[#A1A1AA]/60 focus:border-[#A855F7] focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label htmlFor="enquiry-type" className="block text-sm font-medium text-[#F8FAFC]">
            Enquiry Category <span className="text-[#EF4444]">*</span>
          </label>
          <select
            id="enquiry-type"
            name="enquiryType"
            required
            value={enquiryType}
            onChange={(e) =>
              setSelectedOverride({
                forQuery: queryType,
                value: e.target.value as EnquiryType,
              })
            }
            className="mt-2 min-h-[46px] w-full rounded-[10px] border border-white/15 bg-[#13131A] px-3.5 py-2.5 text-sm text-[#F8FAFC] focus:border-[#A855F7] focus:outline-none"
          >
            {ENQUIRY_TYPE_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="enquiry-message" className="block text-sm font-medium text-[#F8FAFC]">
            Enquiry Details <span className="text-[#EF4444]">*</span>
          </label>
          <textarea
            id="enquiry-message"
            name="message"
            required
            rows={5}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            aria-invalid={Boolean(fieldErrors.message)}
            aria-describedby={fieldErrors.message ? "enquiry-message-error" : undefined}
            placeholder="Share your goals, institution context, cohort size, or GloveCom pilot requirements..."
            className="mt-2 w-full rounded-[10px] border border-white/15 bg-[#13131A] px-3.5 py-3 text-sm text-[#F8FAFC] placeholder:text-[#A1A1AA]/60 focus:border-[#A855F7] focus:outline-none"
          />
          {fieldErrors.message && (
            <p id="enquiry-message-error" className="mt-1.5 text-xs text-[#EF4444]">
              {fieldErrors.message}
            </p>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-1">
          <button
            type="submit"
            disabled={submitting}
            className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-[10px] bg-[#7C3AED] px-6 py-3 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#A855F7] disabled:cursor-not-allowed disabled:opacity-60"
          >
            <Send className="h-4 w-4 stroke-[1.75]" />
            <span>{submitting ? "Sending Enquiry..." : "Prepare & Validate Enquiry"}</span>
          </button>

          {directWhatsappUrl ? (
            <a
              href={directWhatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackAnalyticsEvent("whatsapp_clicked", { enquiry_type: enquiryType })
              }
              className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-[10px] border border-[#10B981]/40 bg-[#13131A] px-5 py-3 text-sm font-medium text-[#F8FAFC] transition-colors hover:border-[#10B981]"
            >
              <MessageCircle className="h-4 w-4 stroke-[1.75] text-[#10B981]" />
              <span>Message via WhatsApp</span>
            </a>
          ) : (
            <button
              type="button"
              onClick={handleCopyContext}
              className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-[10px] border border-white/15 bg-[#13131A] px-4 py-3 text-xs font-medium text-[#A1A1AA] transition-colors hover:border-white/30 hover:text-[#F8FAFC]"
            >
              {copiedContext ? (
                <>
                  <Check className="h-4 w-4 stroke-[1.75] text-[#10B981]" />
                  <span>Context Prompt Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4 stroke-[1.6]" />
                  <span>Copy Context Template</span>
                </>
              )}
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
