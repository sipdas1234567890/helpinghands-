import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getSiteConfig, getSiteData } from "@/lib/site-data";
import { createPageMetadata } from "@/lib/seo";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { FinalCtaSection } from "@/components/ui/FinalCtaSection";
import { FaqAccordionClient } from "@/components/faq/FaqAccordionClient";

export const metadata = createPageMetadata({
  title: "FAQ | GloveCom, Pilots, Programmes & Partnerships – Helping Hands",
  description:
    "Frequently asked questions about GloveCom's development stage, hospital clinical pilots, school and college EdTech programmes, hackathon mentorship, and partnerships.",
  path: "/faq",
});

export default function FaqPage() {
  const config = getSiteConfig();
  const store = getSiteData();

  return (
    <div>
      {/* Dark Hero */}
      <section className="border-b border-white/[0.06] bg-architectural-grid py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            as="h1"
            eyebrow="Frequently Asked Questions"
            title="Clear Answers Across GloveCom, Training & Partnerships"
            description="Transparent details on GloveCom's current validation stage, hospital pilot protocols, school and college programmes, and our startup positioning."
          />
        </div>
      </section>

      {/* Crisp White FAQ Band */}
      <section className="light-section py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <FaqAccordionClient items={store.faqs} />

          <div className="light-card-subtle mt-10 p-6 sm:flex sm:items-center sm:justify-between">
            <div>
              <h2 className="font-heading text-lg font-bold text-[#0B0B0F]">
                Have an institution-specific question?
              </h2>
              <p className="mt-1 text-sm text-[#475569]">
                Reach out directly through our categorised enquiry router.
              </p>
            </div>
            <Link
              href="/contact"
              className="mt-4 inline-flex min-h-[44px] items-center gap-2 rounded-[10px] bg-[#7C3AED] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#A855F7] sm:mt-0"
            >
              <span>Ask Our Team</span>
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
