import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  Building2,
  Cpu,
  GraduationCap,
  HandHeart,
  Layers,
  Quote,
  Rocket,
  Sparkles,
  Stethoscope,
} from "lucide-react";
import { BUSINESS_VERTICALS, SUPPORTING_CAPABILITIES } from "@/data/seed";
import { getSiteConfig, getSiteData } from "@/lib/site-data";
import { createPageMetadata } from "@/lib/seo";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { FinalCtaSection } from "@/components/ui/FinalCtaSection";
import { GloveComArchitectureVisual } from "@/components/visuals/GloveComArchitectureVisual";

export const metadata = createPageMetadata({
  title:
    "Helping Hands – A Voice for Voiceless | Assistive Tech, Innovation & EdTech Startup",
  description:
    "Helping Hands builds assistive communication solutions like GloveCom, runs hackathon and startup development programmes, and delivers hands-on hardware and EdTech training across India.",
  path: "/",
});

export default function HomePage() {
  const config = getSiteConfig();
  const store = getSiteData();
  const glovecom = store.products[0];
  const featuredMilestones = store.achievements.filter((m) => m.featured).slice(0, 6);
  const verifiedTestimonials = config.testimonials.filter((t) => t.writtenPermissionConfirmed);
  const showTestimonials =
    config.verifiedTestimonialsEnabled && verifiedTestimonials.length > 0;

  return (
    <div>
      {/* 1. Hero Section (Dark Matte Black Showcase) */}
      <section className="relative overflow-hidden border-b border-white/[0.07] bg-architectural-grid">
        <div
          aria-hidden="true"
          className="ambient-violet-glow pointer-events-none absolute inset-0"
        />
        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#A855F7]/30 bg-[#13131A]/90 px-3.5 py-1.5">
                <Sparkles className="h-3.5 w-3.5 stroke-[1.6] text-[#C084FC]" />
                <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#C084FC]">
                  Assistive Technology • Innovation & Startup Dev • Practical EdTech
                </span>
              </div>

              <h1 className="mt-6 font-heading text-4xl font-bold leading-[1.08] tracking-[-0.025em] text-[#F8FAFC] sm:text-5xl lg:text-[58px]">
                {config.heroHeadline}
              </h1>

              <p className="measure-prose mt-6 text-base leading-[1.65] text-[#A1A1AA] sm:text-lg">
                {config.heroSubheadline}
              </p>

              <div className="mt-8 flex flex-wrap gap-3.5">
                <Link
                  href="/products/glovecom"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-[10px] bg-[#7C3AED] px-6 py-3 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#A855F7]"
                >
                  <span>{config.heroPrimaryCtaLabel}</span>
                  <ArrowRight className="h-4 w-4 stroke-[1.75]" />
                </Link>
                <Link
                  href="/collaborations"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-[10px] border border-white/15 bg-[#13131A] px-6 py-3 text-sm font-medium text-[#F8FAFC] transition-colors duration-200 hover:border-[#A855F7]/50"
                >
                  <span>{config.heroSecondaryCtaLabel}</span>
                </Link>
              </div>

              {/* Confirmed Ecosystem Anchors */}
              <div className="mt-10 grid grid-cols-2 gap-4 border-t border-white/10 pt-6 sm:grid-cols-3">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#A1A1AA]">
                    Initiated
                  </p>
                  <p className="mt-1 font-heading text-lg font-semibold text-[#F8FAFC]">
                    2023 • GloveCom
                  </p>
                </div>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#A1A1AA]">
                    Incubation (2026)
                  </p>
                  <p className="mt-1 font-heading text-lg font-semibold text-[#F8FAFC]">
                    IIT Madras Nirmaan
                  </p>
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#A1A1AA]">
                    Pilot Validation (2026)
                  </p>
                  <p className="mt-1 font-heading text-lg font-semibold text-[#F8FAFC]">
                    Jalappa Foundation
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <GloveComArchitectureVisual />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Introduction to Helping Hands (Crisp White Editorial Section) */}
      <section className="light-section border-b border-slate-200 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <SectionHeader
                tone="light"
                eyebrow="Helping Hands • A Voice for Voiceless"
                title="An Assistive Technology, Innovation & EdTech Startup"
              />
            </div>
            <div className="lg:col-span-7">
              <p className="measure-prose text-base leading-[1.7] text-[#0F172A] sm:text-lg">
                Communication should never be a barrier to dignity, education, or opportunity. At
                Helping Hands, we combine assistive hardware and accessibility engineering, structured
                innovation and startup mentorship, and practical electronics and EdTech training to
                create meaningful impact across healthcare, education, and entrepreneurship.
              </p>
              <p className="measure-prose mt-4 text-base leading-[1.7] text-[#475569]">
                Using embedded systems, electronics, IoT, software, and AI/ML strictly within our
                three core verticals, we turn practical problem-solving into real-world solutions.
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                {SUPPORTING_CAPABILITIES.map((cap) => (
                  <span
                    key={cap}
                    className="rounded-lg border border-[#7C3AED]/20 bg-[#F5F3FF] px-3 py-1.5 font-mono text-xs font-medium text-[#5B21B6]"
                  >
                    {cap}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Three Core Business Verticals (Soft Off-White Section) */}
      <section className="light-section-tinted py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            tone="light"
            eyebrow="Three Core Business Verticals"
            title="Focused Execution Across Healthcare, Entrepreneurship & Hands-On Tech"
            description="Every engineering discipline we apply operates inside these three clear business verticals—never as generic standalone IT services."
          />

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {BUSINESS_VERTICALS.map((vertical, idx) => {
              const Icon =
                idx === 0 ? HandHeart : idx === 1 ? Rocket : GraduationCap;
              return (
                <article
                  key={vertical.id}
                  className="light-card flex flex-col justify-between p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#7C3AED]/40 sm:p-7"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#7C3AED]/20 bg-[#F5F3FF] text-[#6D28D9]">
                        <Icon className="h-5 w-5 stroke-[1.6]" />
                      </span>
                      <span className="font-mono text-xs font-semibold text-[#6D28D9]">
                        VERTICAL {vertical.number}
                      </span>
                    </div>

                    <h3 className="mt-5 font-heading text-xl font-bold text-[#0B0B0F] sm:text-2xl">
                      {vertical.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#475569] sm:text-base">
                      {vertical.summary}
                    </p>

                    <div className="mt-5 border-t border-slate-100 pt-4">
                      <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#6D28D9]">
                        Target Audience
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-[#475569]">
                        {vertical.targetAudience}
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-3 pt-2">
                    <Link
                      href={`/services#${vertical.id}`}
                      className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-[#6D28D9] transition-colors hover:text-[#0B0B0F]"
                    >
                      <span>Explore Vertical</span>
                      <ArrowRight className="h-4 w-4 stroke-[1.75]" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Featured Product – GloveCom (Dark Matte Spotlight) */}
      <section className="border-y border-white/[0.06] bg-[#0B0B0F] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="glass-card overflow-hidden p-7 sm:p-10 lg:p-12">
            <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#A855F7]/30 bg-[#7C3AED]/15 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.12em] text-[#C084FC]">
                  Featured Flagship Product
                </span>
                <h2 className="mt-4 font-heading text-3xl font-bold text-[#F8FAFC] sm:text-4xl">
                  {glovecom?.name} — {glovecom?.tagline}
                </h2>
                <p className="measure-prose mt-4 text-base leading-[1.65] text-[#A1A1AA] sm:text-lg">
                  {glovecom?.shortSummary} Built for customisation and real-world validation,
                  GloveCom anchors our assistive technology work as we continue refinement and
                  pilot testing.
                </p>

                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  <div className="rounded-xl border border-white/10 bg-[#0B0B0F]/70 p-4">
                    <div className="flex items-center gap-2 text-xs font-semibold text-[#F8FAFC]">
                      <Stethoscope className="h-4 w-4 stroke-[1.6] text-[#10B981]" />
                      <span>Clinical &amp; Pilot Focus</span>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#A1A1AA]">
                      Doctor validation and pilot evaluation with Jalappa Foundation (2026).
                    </p>
                  </div>
                  <div className="rounded-xl border border-white/10 bg-[#0B0B0F]/70 p-4">
                    <div className="flex items-center gap-2 text-xs font-semibold text-[#F8FAFC]">
                      <Layers className="h-4 w-4 stroke-[1.6] text-[#C084FC]" />
                      <span>User-Adaptive Design</span>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#A1A1AA]">
                      Customisable gesture and user adaptation rather than rigid one-size assumptions.
                    </p>
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap gap-3.5">
                  <Link
                    href="/products/glovecom"
                    className="inline-flex min-h-[46px] items-center gap-2 rounded-[10px] bg-[#7C3AED] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#A855F7]"
                  >
                    <span>View GloveCom Details</span>
                    <ArrowRight className="h-4 w-4 stroke-[1.75]" />
                  </Link>
                  <Link
                    href="/contact?type=glovecom-pilot"
                    className="inline-flex min-h-[46px] items-center gap-2 rounded-[10px] border border-white/15 bg-[#13131A] px-6 py-3 text-sm font-medium text-[#F8FAFC] transition-colors hover:border-[#A855F7]/50"
                  >
                    <span>Request Pilot Info</span>
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-5">
                <GloveComArchitectureVisual compact />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Our Programmes (Crisp White Section) */}
      <section className="light-section py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeader
              tone="light"
              eyebrow="Our Programmes"
              title="From Intensive Hackathons to Hands-On Hardware Labs"
              description="From intensive hackathon preparation and startup pitch training to practical embedded systems, IoT, robotics, and hardware kit workshops, our programmes help students and institutions move from theory to working prototypes."
            />
            <Link
              href="/programmes"
              className="inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-[10px] border border-[#7C3AED]/30 bg-[#F5F3FF] px-5 py-2.5 text-sm font-semibold text-[#6D28D9] transition-colors hover:bg-[#EDE9FE]"
            >
              <span>Explore Programmes</span>
              <ArrowRight className="h-4 w-4 stroke-[1.75]" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <div className="light-card-subtle p-6 sm:p-7">
              <div className="flex items-center gap-2.5 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#6D28D9]">
                <Rocket className="h-4 w-4 stroke-[1.6]" />
                <span>Vertical 2 • Hackathon &amp; Startup Tracks</span>
              </div>
              <h3 className="mt-3 font-heading text-xl font-bold text-[#0B0B0F]">
                Hackathon Prep, MVP Guidance, BMC &amp; Pitch Readiness
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#475569]">
                Designed for school and college students, aspiring founders, and campus E-Cells to
                sharpen problem-solution fit, build structured Business Model Canvases, and deliver
                disciplined jury pitches.
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {[
                  "Hackathon Training",
                  "Design Thinking",
                  "Prototype & MVP",
                  "BMC & Pitch Decks",
                  "EDPs",
                ].map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-[#0B0B0F]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="light-card-subtle p-6 sm:p-7">
              <div className="flex items-center gap-2.5 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#6D28D9]">
                <Cpu className="h-4 w-4 stroke-[1.6]" />
                <span>Vertical 3 • EdTech &amp; Practical Training</span>
              </div>
              <h3 className="mt-3 font-heading text-xl font-bold text-[#0B0B0F]">
                Embedded Systems, IoT, Robotics &amp; Physical Hardware Kits
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#475569]">
                Trainer-led, game-based and project-based learning modules tailored separately for
                schools and colleges—replacing passive theory with physical electronics and working
                hardware confidence.
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {[
                  "Embedded Systems",
                  "IoT Prototypes",
                  "Robotics & Electronics",
                  "Physical Hardware Kits",
                  "School & College Tracks",
                ].map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-[#0B0B0F]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Achievements & Recognitions + Impact & Milestones (Deep Charcoal Section) */}
      <section className="border-y border-white/[0.06] bg-[#13131A] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeader
              eyebrow="Achievements & Milestones (2023–2026)"
              title="Progress Built on Validation, Showcases & Incubation"
              description="Since initiating GloveCom in 2023, Helping Hands has progressed through national and state hackathons, pitch competitions, incubation at IIT Madras Nirmaan, and doctor validation and pilot testing with Jalappa Foundation."
            />
            <Link
              href="/achievements"
              className="inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-[10px] border border-[#A855F7]/35 bg-[#0B0B0F] px-5 py-2.5 text-sm font-semibold text-[#F8FAFC] transition-colors hover:border-[#A855F7]"
            >
              <span>See Full Timeline</span>
              <ArrowRight className="h-4 w-4 stroke-[1.75]" />
            </Link>
          </div>

          {/* Highlight Milestones */}
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {featuredMilestones.map((item) => (
              <div key={item.id} className="glass-card-subtle p-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-md bg-[#7C3AED]/20 px-2.5 py-1 font-mono text-xs font-semibold text-[#C084FC]">
                    {item.year}
                  </span>
                  <span className="font-mono text-[11px] text-[#A1A1AA]">{item.category}</span>
                </div>
                <h3 className="mt-3 font-heading text-base font-semibold text-[#F8FAFC]">
                  {item.title}
                </h3>
              </div>
            ))}
          </div>

          {/* Impact & Milestones 2023-2026 Progression */}
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                year: "2023",
                title: "Concept & Initiation",
                desc: "GloveCom initiated alongside early state and national innovation recognitions.",
              },
              {
                year: "2024",
                title: "National & International Challenges",
                desc: "Technoxian Innovation Challenge international participation and Impairathon finalist showcase.",
              },
              {
                year: "2025",
                title: "Pitch & Hackathon Wins",
                desc: "First prizes at National Startup Yuva Pitch Fest (IIT Madras) and Bharat Billion Impact Challenge 2.0.",
              },
              {
                year: "2026",
                title: "Incubation & Doctor-Led Pilot",
                desc: "IIT Madras Nirmaan incubation, startup summits, pitch finals, and Jalappa Foundation pilot testing.",
              },
            ].map((stage) => (
              <div
                key={stage.year}
                className="rounded-xl border border-white/10 bg-[#0B0B0F] p-5"
              >
                <div className="flex items-center gap-2 font-mono text-xs font-bold text-[#C084FC]">
                  <Award className="h-4 w-4 stroke-[1.6]" />
                  <span>{stage.year}</span>
                </div>
                <h3 className="mt-2 font-heading text-base font-semibold text-[#F8FAFC]">
                  {stage.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#A1A1AA]">{stage.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Institutional Collaborations (Crisp White Section) */}
      <section className="light-section py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <SectionHeader
                tone="light"
                eyebrow="Institutional Collaborations"
                title="Built Together With Hospitals, Schools, Colleges & Incubators"
                description="Meaningful assistive innovation and practical education require strong institutional partners. We work with hospitals and rehabilitation centres for validation and pilots, schools and colleges for training and innovation programmes, and ecosystem partners to support emerging founders."
              />
              <div className="mt-8">
                <Link
                  href="/collaborations"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-[10px] bg-[#7C3AED] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#A855F7]"
                >
                  <span>Become a Partner</span>
                  <ArrowRight className="h-4 w-4 stroke-[1.75]" />
                </Link>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-6">
              {[
                {
                  title: "Hospitals & Rehab Centres",
                  desc: "Structured clinical feedback, assistive validation & GloveCom pilot testing.",
                },
                {
                  title: "Schools & STEM Labs",
                  desc: "Age-appropriate electronics, robotics, physical hardware kits & ideation.",
                },
                {
                  title: "Colleges & E-Cells",
                  desc: "Hackathon bootcamps, embedded/IoT labs, BMC & pitch readiness.",
                },
                {
                  title: "Incubators & Ecosystem Hubs",
                  desc: "Joint founder mentorship, prototype clinics & corporate/CSR tracks.",
                },
              ].map((card) => (
                <div key={card.title} className="light-card-subtle p-5">
                  <Building2 className="h-5 w-5 stroke-[1.6] text-[#6D28D9]" />
                  <h3 className="mt-3 font-heading text-base font-bold text-[#0B0B0F]">
                    {card.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#475569]">{card.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 8. Conditional Testimonials (Light Off-White Band when verified permissions exist) */}
      {showTestimonials && (
        <section className="light-section-tinted border-t border-slate-200 py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeader
              tone="light"
              eyebrow="Verified Partner Voices"
              title="Perspectives From Approved Collaborators"
            />
            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {verifiedTestimonials.map((item) => (
                <blockquote key={item.id} className="light-card p-6">
                  <Quote className="h-5 w-5 stroke-[1.6] text-[#6D28D9]" />
                  <p className="mt-4 text-sm leading-relaxed text-[#0F172A]">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                  <footer className="mt-4 border-t border-slate-100 pt-3 text-xs text-[#475569]">
                    <span className="font-semibold text-[#0B0B0F]">{item.authorName}</span> —{" "}
                    {item.authorRole}, {item.institution}
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 9. Final CTA (Dark Band leading into Footer) */}
      <div className="border-t border-white/[0.06] bg-[#0B0B0F]">
        <FinalCtaSection heading={config.finalCtaHeading} body={config.finalCtaBody} />
      </div>
    </div>
  );
}
