import React from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Cpu, GraduationCap, HandHeart, Rocket } from "lucide-react";
import { BUSINESS_VERTICALS, SUPPORTING_CAPABILITIES } from "@/data/seed";
import { getSiteConfig } from "@/lib/site-data";
import { createPageMetadata } from "@/lib/seo";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { FinalCtaSection } from "@/components/ui/FinalCtaSection";

export const metadata = createPageMetadata({
  title:
    "Services | Assistive Tech, Hackathon & Startup Dev, Practical EdTech – Helping Hands",
  description:
    "Explore Helping Hands' three core verticals: assistive technology and accessibility solutions, hackathon and startup development, and hands-on EdTech training.",
  path: "/services",
});

export default function ServicesPage() {
  const config = getSiteConfig();

  return (
    <div>
      {/* 1. Services Overview & Vertical Anchor Navigation (Dark Hero) */}
      <section className="border-b border-white/[0.06] bg-architectural-grid py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            as="h1"
            eyebrow="Services & Core Verticals"
            title="Three Core Business Verticals Engineered for Measurable Outcomes"
            description="Helping Hands delivers structured solutions for hospitals and rehab centres, schools and colleges, student builders, and early-stage founders."
          />

          <div className="mt-8 flex flex-wrap gap-3">
            {BUSINESS_VERTICALS.map((v) => (
              <a
                key={v.id}
                href={`#${v.id}`}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-[10px] border border-[#A855F7]/30 bg-[#13131A] px-4 py-2 text-sm font-medium text-[#F8FAFC] transition-colors hover:border-[#A855F7] hover:bg-[#7C3AED]/15"
              >
                <span className="font-mono text-xs text-[#C084FC]">{v.number}</span>
                <span>{v.shortTitle}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 2, 3, 4: Detailed Vertical Breakdowns (Clean Off-White Editorial Section) */}
      <section className="light-section-tinted py-16 sm:py-20">
        <div className="mx-auto max-w-7xl space-y-10 px-4 sm:px-6 lg:px-8">
          {BUSINESS_VERTICALS.map((v, idx) => {
            const Icon = idx === 0 ? HandHeart : idx === 1 ? Rocket : GraduationCap;
            return (
              <article
                key={v.id}
                id={v.id}
                className="light-card p-6 sm:p-9 lg:p-10"
              >
                <div className="grid gap-8 lg:grid-cols-12">
                  <div className="lg:col-span-5">
                    <div className="flex items-center gap-3">
                      <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#7C3AED]/20 bg-[#F5F3FF] text-[#6D28D9]">
                        <Icon className="h-5 w-5 stroke-[1.6]" />
                      </span>
                      <span className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#6D28D9]">
                        Vertical {v.number}
                      </span>
                    </div>

                    <h2 className="mt-4 font-heading text-2xl font-bold text-[#0B0B0F] sm:text-3xl">
                      {v.title}
                    </h2>
                    <p className="mt-3 text-base leading-relaxed text-[#475569]">
                      {v.introduction}
                    </p>

                    <div className="mt-6 rounded-xl border border-slate-200 bg-[#F8FAFC] p-4">
                      <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#6D28D9]">
                        Problems Addressed
                      </p>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">
                        {v.problemsAddressed}
                      </p>
                    </div>

                    <div className="mt-6">
                      <Link
                        href={v.ctaHref}
                        className="inline-flex min-h-[46px] items-center gap-2 rounded-[10px] bg-[#7C3AED] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#A855F7]"
                      >
                        <span>{v.ctaLabel}</span>
                        <ArrowRight className="h-4 w-4 stroke-[1.75]" />
                      </Link>
                    </div>
                  </div>

                  <div className="grid gap-5 lg:col-span-7">
                    <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-5">
                      <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#6D28D9]">
                        Services Offered
                      </h3>
                      <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
                        {v.servicesOffered.map((service) => (
                          <li
                            key={service}
                            className="flex items-start gap-2 text-sm text-[#0F172A]"
                          >
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 stroke-[1.6] text-[#059669]" />
                            <span>{service}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2">
                      <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-5">
                        <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#6D28D9]">
                          Target Audience
                        </h3>
                        <p className="mt-2.5 text-sm leading-relaxed text-[#475569]">
                          {v.targetAudience}
                        </p>
                      </div>

                      <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-5">
                        <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#6D28D9]">
                          Delivery &amp; Outcomes
                        </h3>
                        <p className="mt-2.5 text-sm leading-relaxed text-[#475569]">
                          {v.deliveryAndOutcomes}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Scannable Comparison Matrix (Dark Section for Contrast) */}
      <section className="border-y border-white/[0.06] bg-[#13131A] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Side-by-Side Comparison"
            title="Vertical Comparison Matrix"
            description="Quick reference across all three Helping Hands business verticals."
          />

          <div
            data-lenis-prevent
            className="mt-8 overflow-x-auto rounded-2xl border border-[#A855F7]/20 bg-[#0B0B0F]"
          >
            <table className="w-full min-w-[760px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-white/10 bg-[#181822]">
                  <th className="p-4 font-mono text-xs uppercase tracking-[0.1em] text-[#C084FC]">
                    Dimension
                  </th>
                  <th className="p-4 font-heading font-semibold text-[#F8FAFC]">
                    Vertical 1: Assistive Tech
                  </th>
                  <th className="p-4 font-heading font-semibold text-[#F8FAFC]">
                    Vertical 2: Hackathon &amp; Startup Dev
                  </th>
                  <th className="p-4 font-heading font-semibold text-[#F8FAFC]">
                    Vertical 3: EdTech &amp; Practical Training
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.07] text-[#A1A1AA]">
                <tr>
                  <td className="p-4 font-medium text-[#F8FAFC]">Introduction</td>
                  {BUSINESS_VERTICALS.map((v) => (
                    <td key={v.id} className="p-4 align-top leading-relaxed">
                      {v.introduction}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="p-4 font-medium text-[#F8FAFC]">Problems Addressed</td>
                  {BUSINESS_VERTICALS.map((v) => (
                    <td key={v.id} className="p-4 align-top leading-relaxed">
                      {v.problemsAddressed}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="p-4 font-medium text-[#F8FAFC]">Target Audience</td>
                  {BUSINESS_VERTICALS.map((v) => (
                    <td key={v.id} className="p-4 align-top leading-relaxed">
                      {v.targetAudience}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="p-4 font-medium text-[#F8FAFC]">Delivery &amp; Outcomes</td>
                  {BUSINESS_VERTICALS.map((v) => (
                    <td key={v.id} className="p-4 align-top leading-relaxed">
                      {v.deliveryAndOutcomes}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="p-4 font-medium text-[#F8FAFC]">Collaborations &amp; CTA</td>
                  {BUSINESS_VERTICALS.map((v) => (
                    <td key={v.id} className="p-4 align-top">
                      <p className="mb-2 text-xs">{v.collaborationTrack}</p>
                      <Link
                        href={v.ctaHref}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#C084FC] hover:text-[#F8FAFC]"
                      >
                        <span>{v.ctaLabel}</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 5. Supporting Engineering Capabilities Note (Crisp White Section) */}
      <section className="light-section py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="light-card-subtle flex flex-col gap-5 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
            <div className="flex items-start gap-4">
              <Cpu className="mt-1 h-6 w-6 shrink-0 stroke-[1.6] text-[#6D28D9]" />
              <div>
                <h2 className="font-heading text-lg font-bold text-[#0B0B0F]">
                  Supporting Engineering Capabilities Rule
                </h2>
                <p className="measure-prose mt-1.5 text-sm leading-relaxed text-[#475569]">
                  {SUPPORTING_CAPABILITIES.join(", ")} are supporting engineering capabilities
                  applied internally within these three core verticals—never independent commercial
                  divisions or generic IT outsourcing services.
                </p>
              </div>
            </div>
            <Link
              href="/programmes"
              className="inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-[10px] border border-[#7C3AED]/30 bg-white px-5 py-2.5 text-sm font-semibold text-[#6D28D9] hover:border-[#7C3AED]"
            >
              <span>View Programmes</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <div className="bg-[#0B0B0F]">
        <FinalCtaSection heading={config.finalCtaHeading} body={config.finalCtaBody} />
      </div>
    </div>
  );
}
