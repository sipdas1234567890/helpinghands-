import React, { Suspense } from "react";
import { Briefcase, MapPin, Layers } from "lucide-react";
import { getSiteConfig, getSiteData } from "@/lib/site-data";
import { createPageMetadata } from "@/lib/seo";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { UnifiedEnquiryForm } from "@/components/forms/UnifiedEnquiryForm";

export const metadata = createPageMetadata({
  title: "Careers & Join Our Team | Helping Hands – A Voice for Voiceless",
  description:
    "Explore open internships, engineering contributor tracks, and practical EdTech training facilitator opportunities with Helping Hands across India.",
  path: "/careers",
});

export default function CareersPage() {
  const config = getSiteConfig();
  const store = getSiteData();

  return (
    <div>
      {/* Dark Hero */}
      <section className="border-b border-white/[0.06] bg-architectural-grid py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            as="h1"
            eyebrow="Careers & Contributor Tracks"
            title="Build Practical Technology That Serves Human Dignity"
            description="Helping Hands welcomes motivated engineering interns, hardware/software contributors, and practical training facilitators aligned with our three core verticals."
          />
        </div>
      </section>

      {/* Light Roles & Talent Form */}
      <section className="light-section-tinted py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-6">
              <h2 className="font-heading text-2xl font-bold text-[#0B0B0F]">
                Active Roles &amp; Expression-of-Interest Tracks
              </h2>
              {store.careers.map((role) => (
                <article key={role.id} className="light-card p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full border border-[#7C3AED]/25 bg-[#F5F3FF] px-3 py-1 font-mono text-[11px] font-semibold text-[#6D28D9]">
                      {role.type}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs text-[#475569]">
                      <MapPin className="h-3.5 w-3.5 text-[#6D28D9]" />
                      <span>{role.mode}</span>
                    </span>
                  </div>

                  <h3 className="mt-3 font-heading text-xl font-bold text-[#0B0B0F]">
                    {role.title}
                  </h3>
                  <p className="mt-1 flex items-center gap-1.5 font-mono text-xs text-[#475569]">
                    <Layers className="h-3.5 w-3.5 text-[#6D28D9]" />
                    <span>{role.vertical}</span>
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#475569]">{role.summary}</p>
                </article>
              ))}

              <div className="light-card p-5 text-xs leading-relaxed text-[#475569]">
                <div className="flex items-center gap-2 font-semibold text-[#0B0B0F]">
                  <Briefcase className="h-4 w-4 text-[#6D28D9]" />
                  <span>General Talent Expression of Interest</span>
                </div>
                <p className="mt-1.5">
                  If your skills span assistive hardware, embedded systems, robotics facilitation,
                  or startup mentorship, prepare your background using the form alongside.
                </p>
              </div>
            </div>

            <div className="lg:col-span-6">
              <Suspense
                fallback={
                  <div className="light-card p-8 text-sm text-[#475569]">
                    Loading application form...
                  </div>
                }
              >
                <UnifiedEnquiryForm
                  whatsappNumber={config.whatsappNumber}
                  officialEmail={config.officialEmail}
                  sourcePage="/careers"
                  defaultType="general"
                />
              </Suspense>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
