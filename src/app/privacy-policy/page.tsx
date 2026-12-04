import React from "react";
import { ShieldAlert } from "lucide-react";
import { getSiteConfig } from "@/lib/cms-store";
import { createPageMetadata } from "@/lib/seo";
import { SectionHeader } from "@/components/ui/SectionHeader";

export const dynamic = "force-dynamic";

export const metadata = createPageMetadata({
  title: "Privacy Policy | Helping Hands – A Voice for Voiceless",
  description:
    "Read how Helping Hands collects, protects, retains, and processes enquiry form submissions, essential security cookies, and optional consent-gated analytics.",
  path: "/privacy-policy",
});

export default async function PrivacyPolicyPage() {
  const config = await getSiteConfig();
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
              Submitted enquiries are used strictly to evaluate and respond to your pilot,
              programme, or institutional collaboration request. Records are stored securely and
              reviewed only by authorised administrators. We do not sell, rent, or broker contact
              information to third-party advertisers. Enquiry data is retained only as long as
              necessary for active coordination or statutory record obligations.
            </p>
          </article>

          <article className="glass-card-subtle p-6 sm:p-8">
            <h2 className="font-heading text-xl font-bold text-[#F8FAFC]">
              3. Cookies &amp; Optional Analytics Consent
            </h2>
            <p className="mt-3">
              We use essential security and session storage mechanisms required for site protection,
              rate limiting, and administrator authentication. Optional analytics events (such as
              measuring enquiry form completion or WhatsApp CTA engagement) run only when
              measurement is configured and you opt in via our privacy banner.
            </p>
          </article>

          <article className="glass-card-subtle p-6 sm:p-8">
            <h2 className="font-heading text-xl font-bold text-[#F8FAFC]">
              4. Security Practices &amp; User Rights
            </h2>
            <p className="mt-3">
              All forms enforce client and server schema validation, hidden honeypot spam
              mitigation, rate limiting, and transport security headers. You may request access to,
              correction of, or deletion of your submitted enquiry records at any time by
              contacting {config.officialEmail || "our team via the Contact page"}.
            </p>
          </article>
        </div>
      </section>
    </div>
  );
}
