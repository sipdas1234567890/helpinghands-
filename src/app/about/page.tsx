import React from "react";
import Link from "next/link";
import { ArrowRight, Compass, Layers, Target, UserCheck, Users } from "lucide-react";
import { BUSINESS_VERTICALS, SUPPORTING_CAPABILITIES } from "@/data/seed";
import { getSiteConfig } from "@/lib/site-data";
import { createPageMetadata } from "@/lib/seo";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { FinalCtaSection } from "@/components/ui/FinalCtaSection";

export const metadata = createPageMetadata({
  title: "About Helping Hands | Mission, Story & Team – A Voice for Voiceless",
  description:
    "Learn about Helping Hands' story, mission, and approach across assistive technology, hackathon and startup development, and practical EdTech training.",
  path: "/about",
});

export default function AboutPage() {
  const config = getSiteConfig();
  const confirmedTeam = config.team.filter((m) => m.isConfirmed);

  return (
    <div>
      {/* 1. Company Intro (Dark Hero) */}
      <section className="border-b border-white/[0.06] bg-architectural-grid py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            as="h1"
            eyebrow="About Helping Hands • A Voice for Voiceless"
            title="An Assistive Technology, Innovation & EdTech Startup"
            description="Initiated in 2023 alongside early work on GloveCom, Helping Hands grew from a conviction that practical engineering should solve real human communication challenges while empowering learners and builders."
          />
        </div>
      </section>

      {/* 2. Our Story & 3. Vision & Mission (White Section) */}
      <section className="light-section py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#6D28D9]">
                Our Story
              </p>
              <h2 className="mt-3 font-heading text-2xl font-bold text-[#0B0B0F] sm:text-3xl">
                Built on Disciplined, Execution-First Engineering
              </h2>
              <p className="measure-prose mt-4 text-base leading-[1.7] text-[#475569]">
                Helping Hands operates under the tagline{" "}
                <strong className="text-[#0B0B0F]">A Voice for Voiceless</strong>, positioned firmly
                as{" "}
                <strong className="text-[#0B0B0F]">
                  An Assistive Technology, Innovation &amp; EdTech Startup
                </strong>
                .
              </p>
              <p className="measure-prose mt-4 text-base leading-[1.7] text-[#475569]">
                Progress across state and national competitions, incubation at IIT Madras Nirmaan
                (2026), and doctor validation and pilot testing with Jalappa Foundation (2026)
                shaped our disciplined, execution-first culture.
              </p>
            </div>

            <div className="grid gap-5 lg:col-span-6">
              <div className="light-card p-6 sm:p-7">
                <div className="flex items-center gap-2.5 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#6D28D9]">
                  <Compass className="h-4 w-4 stroke-[1.6]" />
                  <span>Vision</span>
                </div>
                <p className="mt-3 text-base leading-relaxed text-[#0F172A]">
                  A world where communication barriers do not limit human potential, and practical
                  innovation and hands-on learning thrive in every institution.
                </p>
              </div>

              <div className="light-card p-6 sm:p-7">
                <div className="flex items-center gap-2.5 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#6D28D9]">
                  <Target className="h-4 w-4 stroke-[1.6]" />
                  <span>Mission</span>
                </div>
                <p className="mt-3 text-base leading-relaxed text-[#0F172A]">
                  To build accessible assistive technologies led by GloveCom, nurture student and
                  founder innovation from idea to pitch-ready execution, and deliver practical
                  hardware and EdTech learning that builds real technical confidence.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Purpose, 5. Problem We Aim to Solve & 6. Our Approach (Off-White Section) */}
      <section className="light-section-tinted border-y border-slate-200 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 lg:grid-cols-3">
            <div className="light-card p-6">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#6D28D9]">
                Our Purpose
              </p>
              <h2 className="mt-3 font-heading text-xl font-bold text-[#0B0B0F]">
                Inclusive Tools &amp; Structured Execution
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#475569]">
                Our purpose is to create assistive tools that support inclusive communication while
                helping students, institutions, and emerging entrepreneurs turn curiosity into
                structured execution.
              </p>
            </div>

            <div className="light-card p-6">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#6D28D9]">
                The Problem We Aim to Solve
              </p>
              <h2 className="mt-3 font-heading text-xl font-bold text-[#0B0B0F]">
                Bridging Communication &amp; Theory Gaps
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#475569]">
                We address everyday communication friction faced by speech- and hearing-impaired
                individuals alongside the gap between passive classroom theory and practical
                hardware and startup execution.
              </p>
            </div>

            <div className="light-card p-6">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#6D28D9]">
                Our Approach
              </p>
              <h2 className="mt-3 font-heading text-xl font-bold text-[#0B0B0F]">
                Outcome-Driven Technical Focus
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#475569]">
                We stay focused on our three core business verticals and apply{" "}
                {SUPPORTING_CAPABILITIES.join(", ")} strictly where they directly serve user
                outcomes.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Our Three Verticals (Dark Matte Section) */}
      <section className="bg-[#0B0B0F] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Focused Architecture"
            title="Our Three Core Business Verticals"
          />
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {BUSINESS_VERTICALS.map((v) => (
              <div key={v.id} className="glass-card-subtle p-6">
                <Layers className="h-5 w-5 stroke-[1.6] text-[#C084FC]" />
                <h3 className="mt-3 font-heading text-lg font-bold text-[#F8FAFC]">{v.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">{v.introduction}</p>
                <Link
                  href={`/services#${v.id}`}
                  className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#C084FC] hover:text-[#F8FAFC]"
                >
                  <span>View Vertical Breakdown</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Founder & 9. Team Introduction (Crisp White Section) */}
      <section className="light-section border-y border-slate-200 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            tone="light"
            eyebrow="Leadership & Core Contributors"
            title="Founder & Team"
            description="Only confirmed founder biographies, portraits, and consenting team member roles are published on Helping Hands."
          />

          <div className="mt-10 grid gap-6 lg:grid-cols-12">
            <div className="light-card p-6 sm:p-8 lg:col-span-6">
              <div className="flex items-start gap-4">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-[#7C3AED]/25 bg-[#F5F3FF] text-[#6D28D9]">
                  <UserCheck className="h-6 w-6 stroke-[1.6]" />
                </div>
                <div>
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#6D28D9]">
                    Founder Introduction
                  </span>
                  <h3 className="mt-1 font-heading text-xl font-bold text-[#0B0B0F]">
                    {config.founder.name}
                  </h3>
                  <p className="text-sm text-[#475569]">{config.founder.role}</p>
                </div>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-[#475569]">{config.founder.bio}</p>
              {!config.founder.isConfirmed && (
                <p className="mt-4 rounded-lg border border-[#F59E0B]/40 bg-[#FFFBEB] px-3 py-2 font-mono text-[11px] text-[#B45309]">
                  Founder name, portrait &amp; verified biography will be published here upon final
                  Founder handover sign-off.
                </p>
              )}
            </div>

            <div className="light-card-subtle p-6 sm:p-8 lg:col-span-6">
              <div className="flex items-center gap-3">
                <Users className="h-5 w-5 stroke-[1.6] text-[#6D28D9]" />
                <h3 className="font-heading text-xl font-bold text-[#0B0B0F]">
                  Core Team &amp; Contributors
                </h3>
              </div>

              {confirmedTeam.length > 0 ? (
                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  {confirmedTeam.map((member) => (
                    <div
                      key={member.id}
                      className="rounded-xl border border-slate-200 bg-white p-4"
                    >
                      <p className="font-heading text-base font-semibold text-[#0B0B0F]">
                        {member.name}
                      </p>
                      <p className="text-xs font-medium text-[#6D28D9]">{member.role}</p>
                      <p className="mt-2 text-xs text-[#475569]">{member.focus}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="mt-4 space-y-3 text-sm leading-relaxed text-[#475569]">
                  <p>
                    Confirmed core team member names, verified roles, and consented portraits are
                    being compiled for the founder handover release.
                  </p>
                  <Link
                    href="/careers"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#6D28D9] hover:text-[#0B0B0F]"
                  >
                    <span>Explore contributor &amp; internship roles</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 10. Journey & Milestones Summary + Final CTA (Dark Section) */}
      <section className="bg-[#0B0B0F] pt-16 sm:pt-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="glass-card flex flex-col justify-between gap-6 p-7 sm:flex-row sm:items-center sm:p-10">
            <div className="max-w-2xl">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#C084FC]">
                Our Journey &amp; Milestones (2023–2026)
              </p>
              <h2 className="mt-2 font-heading text-2xl font-bold text-[#F8FAFC] sm:text-3xl">
                From GloveCom Initiation to IIT Madras Nirmaan &amp; Clinical Pilots
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
                Explore our complete 20-item chronological record spanning 2023–2026 hackathons,
                pitch wins, institutional recognitions, IIT Madras Nirmaan incubation, and doctor
                validation with Jalappa Foundation.
              </p>
            </div>
            <Link
              href="/achievements"
              className="inline-flex min-h-[46px] shrink-0 items-center gap-2 rounded-[10px] bg-[#7C3AED] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#A855F7]"
            >
              <span>View Full Timeline</span>
              <ArrowRight className="h-4 w-4 stroke-[1.75]" />
            </Link>
          </div>
        </div>

        <FinalCtaSection heading={config.finalCtaHeading} body={config.finalCtaBody} />
      </section>
    </div>
  );
}
