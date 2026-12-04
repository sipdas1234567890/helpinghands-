import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Briefcase,
  Building2,
  GraduationCap,
  Landmark,
  School,
  ShieldAlert,
  Stethoscope,
} from "lucide-react";
import { PARTNERSHIP_TRACKS } from "@/data/seed";
import { getSiteConfig } from "@/lib/site-data";
import { createPageMetadata } from "@/lib/seo";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { FinalCtaSection } from "@/components/ui/FinalCtaSection";

export const metadata = createPageMetadata({
  title:
    "Collaborations & Partnerships | Hospitals, Schools, Colleges & Ecosystem – Helping Hands",
  description:
    "Partner with Helping Hands across hospital assistive pilots, school and college training, institutional programmes, startup ecosystems, and corporate initiatives.",
  path: "/collaborations",
});

function TrackIcon({ id }: { id: string }) {
  switch (id) {
    case "hospital":
      return <Stethoscope className="h-5 w-5 stroke-[1.6]" />;
    case "school":
      return <School className="h-5 w-5 stroke-[1.6]" />;
    case "college":
      return <GraduationCap className="h-5 w-5 stroke-[1.6]" />;
    case "institutional-training":
      return <Building2 className="h-5 w-5 stroke-[1.6]" />;
    case "startup-ecosystem":
      return <Landmark className="h-5 w-5 stroke-[1.6]" />;
    default:
      return <Briefcase className="h-5 w-5 stroke-[1.6]" />;
  }
}

export default function CollaborationsPage() {
  const config = getSiteConfig();

  return (
    <div>
      {/* Dark Hero */}
      <section className="border-b border-white/[0.06] bg-architectural-grid py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            as="h1"
            eyebrow="Collaborations & Partnerships"
            title="Six Structured Partnership Tracks Across Healthcare, Education & Ecosystem"
            description="Helping Hands collaborates with hospitals, rehabilitation centres, schools, colleges, technical institutes, incubators, and corporate teams through clearly scoped engagement models."
          />
          <div className="mt-8">
            <Link
              href="/contact?type=partnership"
              className="inline-flex min-h-[46px] items-center gap-2 rounded-[10px] bg-[#7C3AED] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#A855F7]"
            >
              <span>Become a Partner</span>
              <ArrowRight className="h-4 w-4 stroke-[1.75]" />
            </Link>
          </div>
        </div>
      </section>

      {/* Six Structured Partnership Tracks (Crisp White Section) */}
      <section className="light-section py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {PARTNERSHIP_TRACKS.map((track) => (
              <article
                key={track.id}
                className="light-card flex flex-col justify-between p-6 transition-all hover:-translate-y-0.5 hover:border-[#7C3AED]/40 sm:p-7"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#7C3AED]/20 bg-[#F5F3FF] text-[#6D28D9]">
                      <TrackIcon id={track.id} />
                    </span>
                    <span className="font-mono text-xs font-semibold text-[#6D28D9]">
                      TRACK {track.number}
                    </span>
                  </div>

                  <h2 className="mt-5 font-heading text-xl font-bold text-[#0B0B0F]">
                    {track.title}
                  </h2>
                  <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.08em] text-[#475569]">
                    {track.audience}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#475569]">
                    {track.description}
                  </p>
                </div>

                <div className="mt-6 border-t border-slate-100 pt-4">
                  <Link
                    href={track.ctaHref}
                    className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-[#6D28D9] hover:text-[#0B0B0F]"
                  >
                    <span>{track.ctaLabel}</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Confirmed Ecosystem & Pilot Context (Off-White Section) */}
      <section className="light-section-tinted border-t border-slate-200 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            tone="light"
            eyebrow="Ecosystem Context"
            title="Incubation & Clinical Validation Milestones (2026)"
            description="Third-party institutional logos are displayed only upon written institutional permission."
          />

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {config.institutionalPartners.map((partner) => (
              <div key={partner.id} className="light-card p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs font-semibold uppercase tracking-[0.1em] text-[#6D28D9]">
                    {partner.category} • {partner.year}
                  </span>
                  {!partner.logoPermissionConfirmed && (
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#F59E0B]/40 bg-[#FFFBEB] px-2.5 py-1 font-mono text-[10px] text-[#B45309]">
                      <ShieldAlert className="h-3 w-3" />
                      <span>Logo display pending written approval</span>
                    </span>
                  )}
                </div>
                <h3 className="mt-3 font-heading text-xl font-bold text-[#0B0B0F]">
                  {partner.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                  {partner.collaborationScope}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="bg-[#0B0B0F]">
        <FinalCtaSection heading={config.finalCtaHeading} body={config.finalCtaBody} />
      </div>
    </div>
  );
}
