import React from "react";
import { ShieldAlert } from "lucide-react";
import { getSiteConfig } from "@/lib/cms-store";
import { createPageMetadata } from "@/lib/seo";
import { SectionHeader } from "@/components/ui/SectionHeader";

export const dynamic = "force-dynamic";

export const metadata = createPageMetadata({
  title: "Terms & Conditions | Helping Hands – A Voice for Voiceless",
  description:
    "Terms governing acceptable website usage, Helping Hands and GloveCom intellectual property, informational pilot disclaimers, and applicable jurisdiction.",
  path: "/terms-and-conditions",
});

export default async function TermsAndConditionsPage() {
  const config = await getSiteConfig();
  const entityDisplay = config.legalEntityName || "Helping Hands";

  return (
    <div>
      <section className="border-b border-white/[0.06] bg-architectural-grid py-14 sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            as="h1"
            eyebrow="Legal Terms"
            title="Terms & Conditions"
            description="Governs acceptable site use, Helping Hands and GloveCom intellectual property, informational disclaimers, and jurisdiction."
          />
          <div className="mt-6 flex items-start gap-2.5 rounded-xl border border-[#F59E0B]/30 bg-[#F59E0B]/10 p-4 text-xs leading-relaxed text-[#F8FAFC]">
            <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 stroke-[1.6] text-[#F59E0B]" />
            <span>
              Governance Notice: Structured Terms &amp; Conditions draft prepared for Phase 1 launch
              — registered entity clause and governing court city require Founder legal review prior
              to final cutover.
            </span>
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-16">
        <div className="mx-auto max-w-4xl space-y-8 px-4 text-sm leading-[1.75] text-[#A1A1AA] sm:px-6 sm:text-base lg:px-8">
          <article className="glass-card-subtle p-6 sm:p-8">
            <h2 className="font-heading text-xl font-bold text-[#F8FAFC]">
              1. Acceptable Website Use
            </h2>
            <p className="mt-3">
              By accessing this website operated by {entityDisplay}, you agree to use it strictly for
              lawful informational, educational, pilot evaluation, and institutional partnership
              enquiries. Automated scraping, spam form submissions, credential probing, or attempts
              to bypass rate limiting or security controls are strictly prohibited.
            </p>
          </article>

          <article className="glass-card-subtle p-6 sm:p-8">
            <h2 className="font-heading text-xl font-bold text-[#F8FAFC]">
              2. Intellectual Property &amp; Trademarks
            </h2>
            <p className="mt-3">
              The names &ldquo;Helping Hands&rdquo;, &ldquo;A Voice for Voiceless&rdquo;, &ldquo;GloveCom&rdquo;,
              custom diagrams, copywriting, programme curricula descriptions, and visual assets are
              the intellectual property of {entityDisplay} unless explicitly attributed to third-party
              institutional partners with permission.
            </p>
          </article>

          <article className="glass-card-subtle p-6 sm:p-8">
            <h2 className="font-heading text-xl font-bold text-[#F8FAFC]">
              3. Informational &amp; Clinical Pilot Disclaimers
            </h2>
            <p className="mt-3">
              Content describing GloveCom reflects ongoing research, refinement, and structured pilot
              validation and does not constitute standalone medical advice or commercial diagnostic
              certification. Institutional pilot terms, EdTech training deliverables, batch sizes,
              and corporate/CSR commitments are governed solely by written agreements executed per
              institution.
            </p>
          </article>

          <article className="glass-card-subtle p-6 sm:p-8">
            <h2 className="font-heading text-xl font-bold text-[#F8FAFC]">
              4. Governing Law &amp; Jurisdiction
            </h2>
            <p className="mt-3">
              These Terms &amp; Conditions are governed by the laws of India. Specific jurisdiction
              and registered office arbitration clauses are confirmed upon final legal entity
              sign-off by the Founder.
            </p>
          </article>
        </div>
      </section>
    </div>
  );
}
