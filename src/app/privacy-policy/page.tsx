import React from "react";
import { ShieldAlert } from "lucide-react";
import { getSiteConfig } from "@/lib/site-data";
import { createPageMetadata } from "@/lib/seo";
import { SectionHeader } from "@/components/ui/SectionHeader";

export const metadata = createPageMetadata({
  title: "Privacy Policy | Helping Hands – A Voice for Voiceless",
  description:
    "Read how Helping Hands handles enquiry form details, essential local browser preferences, and optional consent-gated analytics.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  const config = getSiteConfig();
  const entityDisplay = config.legalEntityName || "Helping Hands";

  return (
    <div>
      <section className="border-b border-white/[0.06] bg-architectural-grid py-14 sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            as="h1"
            eyebrow="Legal & Privacy Governance"
            title="Privacy Policy"
            description="Details on enquiry form data collection, cookies and analytics consent, retention, security practices, and user data rights."
          />
          <div className="mt-6 flex items-start gap-2.5 rounded-xl border border-[#F59E0B]/30 bg-[#F59E0B]/10 p-4 text-xs leading-relaxed text-[#F8FAFC]">
            <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 stroke-[1.6] text-[#F59E0B]" />
            <span>
              Governance Notice: Structured Privacy Policy draft prepared for Phase 1 launch — final
              registered legal entity details and jurisdiction require Founder legal review prior to
              commercial cutover.
            </span>
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-16">
        <div className="mx-auto max-w-4xl space-y-8 px-4 text-sm leading-[1.75] text-[#A1A1AA] sm:px-6 sm:text-base lg:px-8">
          <article className="glass-card-subtle p-6 sm:p-8">
            <h2 className="font-heading text-xl font-bold text-[#F8FAFC]">
              1. Data We Collect Through Enquiry Forms
            </h2>
            <p className="mt-3">
              When you submit an enquiry on {entityDisplay} (such as requesting a GloveCom clinical
              pilot, school/college EdTech training proposal, hackathon mentorship, or partnership),
              we collect only the information you actively enter: full name, email address, phone or
              WhatsApp number, optional organisation name, enquiry category, and message details.
            </p>
          </article>

          <article className="glass-card-subtle p-6 sm:p-8">
            <h2 className="font-heading text-xl font-bold text-[#F8FAFC]">
              2. How We Use &amp; Retain Submitted Information
            </h2>
            <p className="mt-3">
              On this static website, enquiry form inputs are validated directly in your browser so
              you can format, copy, or initiate an email/WhatsApp message (or send via an optional
              configured form endpoint). Helping Hands does not sell, rent, or broker contact
              information to third-party advertisers.
            </p>
          </article>

          <article className="glass-card-subtle p-6 sm:p-8">
            <h2 className="font-heading text-xl font-bold text-[#F8FAFC]">
              3. Local Preferences &amp; Optional Analytics Consent
            </h2>
            <p className="mt-3">
              We store your cookie/analytics preference locally in your browser (`localStorage`).
              Optional analytics events (such as measuring enquiry preparation or WhatsApp CTA
              engagement) run only when measurement is configured and you opt in via our privacy
              banner.
            </p>
          </article>

          <article className="glass-card-subtle p-6 sm:p-8">
            <h2 className="font-heading text-xl font-bold text-[#F8FAFC]">
              4. Security Practices &amp; User Rights
            </h2>
            <p className="mt-3">
              Forms enforce client-side schema validation and static transport security headers at
              the hosting edge. You may request access to, correction of, or deletion of any
              shared correspondence at any time by contacting{" "}
              {config.officialEmail || "our team via the Contact page"}.
            </p>
          </article>
        </div>
      </section>
    </div>
  );
}
