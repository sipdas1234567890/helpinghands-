import React from "react";
import Link from "next/link";
import { ArrowRight, Layers, ShieldCheck, Stethoscope } from "lucide-react";
import { getSiteConfig, getSiteData } from "@/lib/site-data";
import { createPageMetadata } from "@/lib/seo";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { FinalCtaSection } from "@/components/ui/FinalCtaSection";
import { GloveComArchitectureVisual } from "@/components/visuals/GloveComArchitectureVisual";

export const metadata = createPageMetadata({
  title: "Products | Assistive Technology Portfolio – Helping Hands",
  description:
    "Explore Helping Hands' assistive technology product portfolio led by GloveCom – Customisable Sign Language Translator Glove, built for clinical validation and institutional pilots.",
  path: "/products",
});

export default function ProductsPage() {
  const config = getSiteConfig();
  const store = getSiteData();

  return (
    <div>
      {/* Dark Hero */}
      <section className="border-b border-white/[0.06] bg-architectural-grid py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            as="h1"
            eyebrow="Product Portfolio"
            title="Assistive Hardware Anchored by Real-World Validation"
            description="Helping Hands focuses its product development on assistive and accessibility technology—led by GloveCom, with future assistive solutions planned as validation progresses. All product details reflect verified current development stages."
          />
        </div>
      </section>

      {/* White Portfolio Showcase */}
      <section className="light-section py-16 sm:py-20">
        <div className="mx-auto max-w-7xl space-y-10 px-4 sm:px-6 lg:px-8">
          {store.products.map((product) => (
            <article key={product.id} className="light-card p-6 sm:p-10">
              <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-6">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="rounded-full border border-[#7C3AED]/30 bg-[#F5F3FF] px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[#6D28D9]">
                      {product.isFlagship ? "Flagship Product" : "Assistive Product"}
                    </span>
                    <span className="rounded-full border border-[#10B981]/35 bg-[#ECFDF5] px-3 py-1 font-mono text-[11px] font-medium text-[#047857]">
                      Initiated {product.initiatedYear}
                    </span>
                  </div>

                  <h2 className="mt-4 font-heading text-3xl font-bold text-[#0B0B0F] sm:text-4xl">
                    {product.name} – {product.tagline}
                  </h2>

                  <p className="mt-2 font-mono text-xs font-medium text-[#6D28D9]">
                    Stage: {product.developmentStage}
                  </p>

                  <p className="measure-prose mt-4 text-base leading-[1.65] text-[#475569]">
                    {product.shortSummary}
                  </p>

                  <ul className="mt-6 space-y-2.5 text-sm text-[#0F172A]">
                    {product.validationMilestones.map((ms) => (
                      <li key={ms} className="flex items-start gap-2.5">
                        <Stethoscope className="mt-0.5 h-4 w-4 shrink-0 stroke-[1.6] text-[#059669]" />
                        <span>{ms}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-8 flex flex-wrap gap-3.5">
                    <Link
                      href={`/products/${product.slug}`}
                      className="inline-flex min-h-[46px] items-center gap-2 rounded-[10px] bg-[#7C3AED] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#A855F7]"
                    >
                      <span>Explore {product.name}</span>
                      <ArrowRight className="h-4 w-4 stroke-[1.75]" />
                    </Link>
                    <Link
                      href={`/contact?type=${product.ctaType}`}
                      className="inline-flex min-h-[46px] items-center gap-2 rounded-[10px] border border-slate-300 bg-[#F8FAFC] px-6 py-3 text-sm font-medium text-[#0B0B0F] hover:border-[#7C3AED]/50"
                    >
                      <span>{product.ctaLabel}</span>
                    </Link>
                  </div>
                </div>

                {/* High-contrast dark schematic panel inside light layout */}
                <div className="lg:col-span-6">
                  <GloveComArchitectureVisual />
                </div>
              </div>
            </article>
          ))}

          {/* Future Assistive Product Roadmap Slot */}
          <div className="light-card-subtle flex flex-col justify-between gap-6 p-6 sm:flex-row sm:items-center sm:p-8">
            <div className="flex items-start gap-4">
              <Layers className="mt-1 h-6 w-6 shrink-0 stroke-[1.6] text-[#6D28D9]" />
              <div>
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#6D28D9]">
                  Future Product Roadmap
                </p>
                <h3 className="mt-1 font-heading text-xl font-bold text-[#0B0B0F]">
                  Additional Assistive &amp; Accessibility Solutions
                </h3>
                <p className="measure-prose mt-2 text-sm leading-relaxed text-[#475569]">
                  Our product portfolio is structured to scale alongside clinical and partner
                  validation. New assistive devices and smart wearables will be published here only
                  after internal engineering validation—separate from current offerings.
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-medium text-[#334155]">
              <ShieldCheck className="h-4 w-4 shrink-0 stroke-[1.6] text-[#059669]" />
              <span>Zero unverified claims policy</span>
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
