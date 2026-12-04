import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getSiteConfig, readCmsStore } from "@/lib/cms-store";
import { createPageMetadata } from "@/lib/seo";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { FinalCtaSection } from "@/components/ui/FinalCtaSection";
import { FaqAccordionClient } from "@/components/faq/FaqAccordionClient";

export const dynamic = "force-dynamic";

export const metadata = createPageMetadata({
  title: "FAQ | GloveCom, Pilots, Programmes & Partnerships – Helping Hands",
  description:
    "Frequently asked questions about GloveCom's development stage, hospital clinical pilots, school and college EdTech programmes, hackathon mentorship, and partnerships.",
  path: "/faq",
});

export default async function FaqPage() {
  const [config, store] = await Promise.all([getSiteConfig(), readCmsStore()]);

  return (
    <div>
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

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <FaqAccordionClient items={store.faqs} />

          <div className="mt-10 rounded-2xl border border-white/10 bg-[#13131A]/70 p-6 sm:flex sm:items-center sm:justify-between">
            <div>
              <h2 className="font-heading text-lg font-bold text-[#F8FAFC]">
                Have an institution-specific question?
              </h2>
              <p className="mt-1 text-sm text-[#A1A1AA]">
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

      <FinalCtaSection heading={config.finalCtaHeading} body={config.finalCtaBody} />
    </div>
  );
}
