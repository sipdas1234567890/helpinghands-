"use client";

import React, { useState } from "react";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, AlertCircle, Send, MessageCircle, Copy, Check } from "lucide-react";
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
  sourcePage?: string;
  defaultType?: EnquiryType;
}

export function UnifiedEnquiryForm({
  whatsappNumber,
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
  const [successData, setSuccessData] = useState<{
    enquiryId: string;
    message: string;
    whatsappUrl: string | null;
  } | null>(null);
  const [copiedContext, setCopiedContext] = useState(false);

  const directWhatsappUrl = buildWhatsappUrl(whatsappNumber, enquiryType, organisation || undefined);
  const contextPreview = getWhatsappContextPreview(enquiryType);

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
      setFormError("Please review the highlighted fields before submitting.");
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const result = (await response.json()) as {
        ok?: boolean;
        enquiryId?: string;
        message?: string;
        whatsappUrl?: string | null;
        error?: string;
        fieldErrors?: Record<string, string>;
      };

      if (!response.ok) {
        if (result.fieldErrors) {
          setFieldErrors(result.fieldErrors);
        }
        setFormError(result.error || "Unable to submit your enquiry right now. Please try again.");
        return;
      }

      trackAnalyticsEvent("enquiry_submitted", {
        enquiry_type: enquiryType,
        source_page: sourcePage,
      });

      setSuccessData({
        enquiryId: result.enquiryId || "confirmed",
        message: result.message || "Your enquiry has been received.",
        whatsappUrl: result.whatsappUrl ?? directWhatsappUrl,
      });
      setName("");
      setEmail("");
      setPhone("");
      setOrganisation("");
      setMessage("");
      setWebsiteHoneypot("");
    } catch {
      setFormError("Network error while submitting your enquiry. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleCopyContext = async () => {
    try {
      await navigator.clipboard.writeText(contextPreview);
      setCopiedContext(true);
      window.setTimeout(() => setCopiedContext(false), 2000);
    } catch {
      // Clipboard blocked in restricted browser contexts
    }
  };

  const selectedOption = ENQUIRY_TYPE_OPTIONS.find((item) => item.value === enquiryType);

  return (
    <div className="glass-card p-6 sm:p-8">
      <div className="border-b border-white/10 pb-5">
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#C084FC]">
          Structured Enquiry Router
        </p>
        <h2 className="mt-2 font-heading text-2xl font-bold text-[#F8FAFC]">
          Send an Institutional or Programme Enquiry
        </h2>
        <p className="mt-2 text-sm text-[#A1A1AA]">
          {selectedOption?.description}
        </p>
      </div>

      {successData && (
        <div
          role="status"
          aria-live="polite"
          className="mt-6 rounded-xl border border-[#10B981]/35 bg-[#10B981]/10 p-4 text-sm text-[#F8FAFC]"
        >
          <div className="flex items-start gap-3">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 stroke-[1.75] text-[#10B981]" />
            <div className="flex-1">
              <p className="font-semibold text-[#10B981]">Enquiry Recorded Successfully</p>
              <p className="mt-1 text-[#F8FAFC]">{successData.message}</p>
              <p className="mt-2 font-mono text-xs text-[#A1A1AA]">
                Reference ID: {successData.enquiryId}
              </p>
              {successData.whatsappUrl && (
                <a
                  href={successData.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackAnalyticsEvent("whatsapp_clicked", { enquiry_type: enquiryType })
                  }
                  className="mt-3 inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#10B981] px-4 py-2 text-xs font-semibold text-[#0B0B0F] transition-opacity hover:opacity-90"
                >
                  <MessageCircle className="h-4 w-4 stroke-[1.75]" />
                  <span>Continue on WhatsApp</span>
                </a>
              )}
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
            <span>{submitting ? "Submitting Enquiry..." : "Submit Enquiry"}</span>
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
