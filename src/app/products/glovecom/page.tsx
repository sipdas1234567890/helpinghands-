import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Cpu,
  ShieldAlert,
  Stethoscope,
} from "lucide-react";
import { getSiteConfig, getSiteData } from "@/lib/site-data";
import { buildBreadcrumbJsonLd, buildProductJsonLd, createPageMetadata } from "@/lib/seo";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { FinalCtaSection } from "@/components/ui/FinalCtaSection";
import { GloveComArchitectureVisual } from "@/components/visuals/GloveComArchitectureVisual";

export const metadata = createPageMetadata({
  title: "GloveCom – Customisable Sign Language Translator Glove | Helping Hands Products",
  description:
    "Explore GloveCom by Helping Hands: a customisable sign language translator glove built for accessible communication, pilot testing, and institutional validation.",
  path: "/products/glovecom",
});

export default function GloveComProductPage() {
  const config = getSiteConfig();
  const store = getSiteData();
  const glovecom = store.products.find((p) => p.slug === "glovecom") ?? store.products[0];

  const productJsonLd = buildProductJsonLd(glovecom);
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Products", path: "/products" },
    { name: "GloveCom", path: "/products/glovecom" },
  ]);

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      {/* 1. Product Overview (Dark Hero) */}
      <section className="border-b border-white/[0.06] bg-architectural-grid py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-xs text-[#A1A1AA]">
            <Link href="/" className="hover:text-[#F8FAFC]">
              Home
            </Link>
            <span>/</span>
            <Link href="/products" className="hover:text-[#F8FAFC]">
              Products
            </Link>
            <span>/</span>
            <span className="text-[#C084FC]">GloveCom</span>
          </nav>

          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#A855F7]/30 bg-[#13131A] px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-[#C084FC]">
                Flagship Assistive Technology • Initiated {glovecom.initiatedYear}
              </span>
              <h1 className="mt-5 font-heading text-4xl font-bold leading-[1.1] text-[#F8FAFC] sm:text-5xl">
                {glovecom.name} – {glovecom.tagline}
              </h1>
              <p className="measure-prose mt-5 text-base leading-[1.65] text-[#A1A1AA] sm:text-lg">
                {glovecom.shortSummary}
              </p>

              <div className="mt-7 flex flex-wrap gap-3.5">
                <Link
                  href="/contact?type=glovecom-pilot"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-[10px] bg-[#7C3AED] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#A855F7]"
                >
                  <span>Enquire for Pilot / Validation</span>
                  <ArrowRight className="h-4 w-4 stroke-[1.75]" />
                </Link>
                <Link
                  href="/achievements"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-[10px] border border-white/15 bg-[#13131A] px-6 py-3 text-sm font-medium text-[#F8FAFC] hover:border-[#A855F7]/50"
                >
                  <span>View Validation Milestones</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <GloveComArchitectureVisual />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Problem Statement & 3. Product Solution (Crisp White Section) */}
      <section className="light-section py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2">
            <div className="light-card-subtle p-7 sm:p-8">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#6D28D9]">
                Problem Statement
              </p>
              <h2 className="mt-3 font-heading text-2xl font-bold text-[#0B0B0F]">
                Everyday Communication Friction in Real Settings
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#475569]">
                {glovecom.problemStatement}
              </p>
            </div>

            <div className="light-card p-7 sm:p-8">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#6D28D9]">
                Product Solution
              </p>
              <h2 className="mt-3 font-heading text-2xl font-bold text-[#0B0B0F]">
                Customisable, Context-Aware Gesture Translation
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#0F172A]">
                {glovecom.solution}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. How It Works (Off-White Section) */}
      <section className="light-section-tinted border-y border-slate-200 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            tone="light"
            eyebrow="Workflow"
            title="How GloveCom Works"
            description="A wearer performs gestures using the wearable glove while onboard sensing captures gesture signals, translates recognised inputs into accessible communication output, and supports iterative calibration and pilot feedback."
          />

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {glovecom.howItWorks.map((item) => (
              <div key={item.step} className="light-card p-6">
                <span className="font-mono text-xs font-bold text-[#6D28D9]">STEP {item.step}</span>
                <h3 className="mt-3 font-heading text-lg font-bold text-[#0B0B0F]">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#475569]">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Key Features & 6. Technology Overview (Dark Technical Section) */}
      <section className="bg-[#0B0B0F] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <SectionHeader eyebrow="Key Features" title="Designed for Practical Adoption" />
              <div className="mt-8 space-y-4">
                {glovecom.keyFeatures.map((feature) => (
                  <div key={feature.title} className="glass-card-subtle p-5">
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 stroke-[1.6] text-[#10B981]" />
                      <div>
                        <h3 className="font-heading text-lg font-semibold text-[#F8FAFC]">
                          {feature.title}
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-[#A1A1AA]">
                          {feature.description}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6">
              <SectionHeader
                eyebrow="Technology Overview"
                title="Integrated Engineering Inside Vertical 1"
              />
              <div className="glass-card mt-8 p-6 sm:p-7">
                <div className="flex items-center gap-2.5 text-sm font-semibold text-[#F8FAFC]">
                  <Cpu className="h-5 w-5 stroke-[1.6] text-[#C084FC]" />
                  <span>Core System Domains</span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA]">
                  {glovecom.technologyOverview.summary}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {glovecom.technologyOverview.supportingDomains.map((domain) => (
                    <span
                      key={domain}
                      className="rounded-lg border border-[#A855F7]/25 bg-[#0B0B0F] px-3 py-1.5 font-mono text-xs text-[#F8FAFC]"
                    >
                      {domain}
                    </span>
                  ))}
                </div>

                <div className="mt-6 flex items-start gap-3 rounded-xl border border-[#F59E0B]/30 bg-[#F59E0B]/10 p-4 text-xs leading-relaxed text-[#F8FAFC]">
                  <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 stroke-[1.6] text-[#F59E0B]" />
                  <span>{glovecom.technologyOverview.specsStatusNote}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Applications & 8. Development & Validation Status (Crisp White Section) */}
      <section className="light-section border-t border-slate-200 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-2">
            <div className="light-card-subtle p-7">
              <div className="flex items-center gap-2.5 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#6D28D9]">
                <Building2 className="h-4 w-4 stroke-[1.6]" />
                <span>Applications</span>
              </div>
              <h2 className="mt-3 font-heading text-2xl font-bold text-[#0B0B0F]">
                Where GloveCom Supports Inclusive Interaction
              </h2>
              <ul className="mt-5 space-y-3 text-sm sm:text-base">
                {glovecom.applications.map((app) => (
                  <li key={app} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 stroke-[1.6] text-[#6D28D9]" />
                    <span className="text-[#0F172A]">{app}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="light-card p-7">
              <div className="flex items-center gap-2.5 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#047857]">
                <Stethoscope className="h-4 w-4 stroke-[1.6]" />
                <span>Development &amp; Validation Status</span>
              </div>
              <h2 className="mt-3 font-heading text-2xl font-bold text-[#0B0B0F]">
                {glovecom.developmentStage}
              </h2>
              <ul className="mt-5 space-y-3 text-sm text-[#0F172A] sm:text-base">
                {glovecom.validationMilestones.map((ms) => (
                  <li key={ms} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 stroke-[1.6] text-[#059669]" />
                    <span>{ms}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-7">
                <Link
                  href="/contact?type=glovecom-pilot"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-[10px] bg-[#7C3AED] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#A855F7]"
                >
                  <span>Enquire for Pilot / Validation</span>
                  <ArrowRight className="h-4 w-4 stroke-[1.75]" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="bg-[#0B0B0F]">
        <FinalCtaSection heading={config.finalCtaHeading} body={config.finalCtaBody} />
      </div>
    </div>
  );
}
