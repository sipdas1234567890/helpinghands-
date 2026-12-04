import React from "react";
import Link from "next/link";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { getSiteConfig, readCmsStore } from "@/lib/cms-store";
import { createPageMetadata } from "@/lib/seo";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { FinalCtaSection } from "@/components/ui/FinalCtaSection";
import { AchievementsTimelineClient } from "@/components/achievements/AchievementsTimelineClient";

export const dynamic = "force-dynamic";

export const metadata = createPageMetadata({
  title: "Achievements & Recognition (2023–2026) | Helping Hands",
  description:
    "Review Helping Hands' milestones from 2023 to 2026, including GloveCom initiation, hackathons, pitch recognitions, IIT Madras Nirmaan incubation, and validation.",
  path: "/achievements",
});

export default async function AchievementsPage() {
  const [config, store] = await Promise.all([getSiteConfig(), readCmsStore()]);

  return (
    <div>
      <section className="border-b border-white/[0.06] bg-architectural-grid py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            as="h1"
            eyebrow="Chronological Timeline • 2023–2026"
            title="Achievements, Recognitions, Incubation & Clinical Validation"
            description="Every milestone across our 2023–2026 journey is presented transparently—explicitly distinguishing competition wins from finalist appearances, summit showcases, incubation, and clinical pilot testing."
          />

          <div className="mt-6 inline-flex items-start gap-2.5 rounded-xl border border-white/10 bg-[#13131A] px-4 py-3 text-xs leading-relaxed text-[#A1A1AA]">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 stroke-[1.6] text-[#10B981]" />
            <span>
              Documentary Verification Governance: Each item carries its documentary sign-off status
              and can be updated directly inside the Founder Admin CMS once certificates and
              institutional approvals are archived.
            </span>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AchievementsTimelineClient milestones={store.achievements} />

          <div className="mt-12 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/10 bg-[#13131A]/60 p-6">
            <div>
              <h2 className="font-heading text-lg font-bold text-[#F8FAFC]">
                Evaluating Helping Hands for a Clinical Pilot or Campus Programme?
              </h2>
              <p className="mt-1 text-sm text-[#A1A1AA]">
                Request supporting institutional documentation or discuss collaboration tracks.
              </p>
            </div>
            <Link
              href="/contact?type=partnership"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-[10px] bg-[#7C3AED] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#A855F7]"
            >
              <span>Connect With Us</span>
              <ArrowRight className="h-4 w-4 stroke-[1.75]" />
            </Link>
          </div>
        </div>
      </section>

      <FinalCtaSection heading={config.finalCtaHeading} body={config.finalCtaBody} />
    </div>
  );
}
