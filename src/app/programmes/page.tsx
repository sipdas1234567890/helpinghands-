import React from "react";
import Link from "next/link";
import { ArrowRight, CalendarClock, CheckCircle2, Cpu, GraduationCap, Rocket, School } from "lucide-react";
import { getSiteConfig, getSiteData } from "@/lib/site-data";
import { createPageMetadata } from "@/lib/seo";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { FinalCtaSection } from "@/components/ui/FinalCtaSection";

export const metadata = createPageMetadata({
  title:
    "Programmes | Hackathon, Startup Dev, Embedded Systems, IoT & Robotics – Helping Hands",
  description:
    "Explore Helping Hands programmes: hackathon training, innovation and startup development, embedded systems, IoT, robotics, and practical hardware learning.",
  path: "/programmes",
});

export default function ProgrammesPage() {
  const config = getSiteConfig();
  const store = getSiteData();
  const hackathonProgrammes = store.programmes.filter((p) => p.track === "hackathon-startup");
  const edtechProgrammes = store.programmes.filter((p) => p.track === "edtech-training");

  return (
    <div>
      {/* 1. Programmes Overview (Dark Hero) */}
      <section className="border-b border-white/[0.06] bg-architectural-grid py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            as="h1"
            eyebrow="Programmes • Verticals 2 & 3"
            title="Practical Programmes Turning Ideas & Theory Into Working Builds"
            description="Structured hackathon mentorship, startup development tracks, and trainer-led embedded systems, IoT, robotics, and hardware kit programmes for schools, colleges, students, and aspiring founders."
          />

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#hackathon-tracks"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-[10px] border border-[#A855F7]/30 bg-[#13131A] px-4 py-2 text-sm font-medium text-[#F8FAFC] hover:border-[#A855F7]"
            >
              <Rocket className="h-4 w-4 stroke-[1.6] text-[#C084FC]" />
              <span>Hackathon &amp; Startup Tracks</span>
            </a>
            <a
              href="#edtech-tracks"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-[10px] border border-[#A855F7]/30 bg-[#13131A] px-4 py-2 text-sm font-medium text-[#F8FAFC] hover:border-[#A855F7]"
            >
              <Cpu className="h-4 w-4 stroke-[1.6] text-[#C084FC]" />
              <span>EdTech &amp; Practical Hardware Tracks</span>
            </a>
            <a
              href="#engagement-models"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-[10px] border border-[#A855F7]/30 bg-[#13131A] px-4 py-2 text-sm font-medium text-[#F8FAFC] hover:border-[#A855F7]"
            >
              <School className="h-4 w-4 stroke-[1.6] text-[#C084FC]" />
              <span>School &amp; College Models</span>
            </a>
          </div>
        </div>
      </section>

      {/* 2. Hackathon, Innovation & Startup Development Tracks (Crisp White Section) */}
      <section id="hackathon-tracks" className="light-section py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            tone="light"
            eyebrow="Vertical 2 • Track Portfolio"
            title="Hackathon, Innovation & Startup Development Tracks"
            description="Helping students, aspiring founders, and campus innovation cells move from raw curiosity to scoped MVPs, structured Business Model Canvases, and clear jury pitches."
          />

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {hackathonProgrammes.map((prog) => (
              <article key={prog.id} className="light-card flex flex-col justify-between p-6 sm:p-7">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#6D28D9]">
                      {prog.audience}
                    </span>
                  </div>
                  <h3 className="mt-3 font-heading text-xl font-bold text-[#0B0B0F] sm:text-2xl">
                    {prog.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#475569]">{prog.summary}</p>

                  <ul className="mt-5 space-y-2 text-sm text-[#0F172A]">
                    {prog.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 stroke-[1.6] text-[#059669]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 border-t border-slate-100 pt-4">
                  <div className="flex flex-wrap gap-2">
                    {prog.formats.map((fmt) => (
                      <span
                        key={fmt}
                        className="rounded-md border border-slate-200 bg-[#F8FAFC] px-2.5 py-1 font-mono text-[11px] text-[#475569]"
                      >
                        {fmt}
                      </span>
                    ))}
                  </div>
                  <Link
                    href={`/contact?type=${prog.ctaType}`}
                    className="mt-4 inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-[#6D28D9] hover:text-[#0B0B0F]"
                  >
                    <span>Enquire About {prog.title}</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. EdTech & Practical Technology Training Tracks (Deep Charcoal Dark Section) */}
      <section
        id="edtech-tracks"
        className="border-y border-white/[0.06] bg-[#13131A] py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Vertical 3 • Hands-On Hardware & Lab Tracks"
            title="EdTech & Practical Technology Training Tracks"
            description="Game-based and project-based technical programmes powered by physical hardware learning kits and trainer-led practical sessions."
          />

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {edtechProgrammes.map((prog) => (
              <article key={prog.id} className="glass-card flex flex-col justify-between p-6 sm:p-7">
                <div>
                  <span className="font-mono text-xs uppercase tracking-[0.12em] text-[#C084FC]">
                    {prog.audience}
                  </span>
                  <h3 className="mt-3 font-heading text-xl font-bold text-[#F8FAFC] sm:text-2xl">
                    {prog.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#A1A1AA]">{prog.summary}</p>

                  <ul className="mt-5 space-y-2 text-sm text-[#F8FAFC]">
                    {prog.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 stroke-[1.6] text-[#10B981]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 border-t border-white/10 pt-4">
                  <div className="flex flex-wrap gap-2">
                    {prog.formats.map((fmt) => (
                      <span
                        key={fmt}
                        className="rounded-md border border-white/10 bg-[#0B0B0F] px-2.5 py-1 font-mono text-[11px] text-[#A1A1AA]"
                      >
                        {fmt}
                      </span>
                    ))}
                  </div>
                  <Link
                    href={`/contact?type=${prog.ctaType}`}
                    className="mt-4 inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-[#C084FC] hover:text-[#F8FAFC]"
                  >
                    <span>Plan {prog.title}</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. School & College Engagement Models & 5. Programme Formats (Off-White Section) */}
      <section id="engagement-models" className="light-section-tinted py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            tone="light"
            eyebrow="Institutional Engagement Models"
            title="Tailored Separately for Schools & Colleges"
          />

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <div className="light-card p-7">
              <div className="flex items-center gap-3">
                <School className="h-5 w-5 stroke-[1.6] text-[#6D28D9]" />
                <h3 className="font-heading text-2xl font-bold text-[#0B0B0F]">
                  School Programmes
                </h3>
              </div>
              <p className="mt-3 text-base leading-relaxed text-[#475569]">
                Focus on age-appropriate electronics, robotics, physical hardware kits, game-based
                learning, and foundational ideation so young students develop intuitive technical
                curiosity safely.
              </p>
            </div>

            <div className="light-card p-7">
              <div className="flex items-center gap-3">
                <GraduationCap className="h-5 w-5 stroke-[1.6] text-[#6D28D9]" />
                <h3 className="font-heading text-2xl font-bold text-[#0B0B0F]">
                  College Programmes
                </h3>
              </div>
              <p className="mt-3 text-base leading-relaxed text-[#475569]">
                Deliver deeper embedded systems, IoT, robotics, hackathon bootcamps, design
                thinking, Business Model Canvas (BMC) preparation, MVP scoping, and pitch training
                for degree and engineering cohorts.
              </p>
            </div>
          </div>

          <div className="light-card mt-8 flex flex-col justify-between gap-6 p-7 sm:flex-row sm:items-center sm:p-9">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#6D28D9]">
                <CalendarClock className="h-4 w-4 stroke-[1.6]" />
                <span>Delivery Formats &amp; Institutional Customisation</span>
              </div>
              <h3 className="mt-2 font-heading text-2xl font-bold text-[#0B0B0F]">
                1-Day Workshops, Bootcamps, Multi-Week Modules &amp; Custom Calendars
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#475569]">
                Delivery formats span 1-day/multi-day workshops, bootcamps, multi-week lab modules,
                and custom institutional programmes tailored to academic calendars. Specific module
                durations, batch sizes, and commercial terms are confirmed per institution.
              </p>
            </div>

            <Link
              href="/contact?type=programme-enquiry"
              className="inline-flex min-h-[46px] shrink-0 items-center gap-2 rounded-[10px] bg-[#7C3AED] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#A855F7]"
            >
              <span>Request a Programme Proposal</span>
              <ArrowRight className="h-4 w-4 stroke-[1.75]" />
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
