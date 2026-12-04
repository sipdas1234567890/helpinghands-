import React, { Suspense } from "react";
import { Briefcase, MapPin, Layers } from "lucide-react";
import { getSiteConfig, readCmsStore } from "@/lib/cms-store";
import { createPageMetadata } from "@/lib/seo";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { UnifiedEnquiryForm } from "@/components/forms/UnifiedEnquiryForm";

export const dynamic = "force-dynamic";

export const metadata = createPageMetadata({
  title: "Careers & Join Our Team | Helping Hands – A Voice for Voiceless",
  description:
    "Explore open internships, engineering contributor tracks, and practical EdTech training facilitator opportunities with Helping Hands across India.",
  path: "/careers",
});

export default async function CareersPage() {
  const [config, store] = await Promise.all([getSiteConfig(), readCmsStore()]);

  return (
    <div>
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

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-6">
              <h2 className="font-heading text-2xl font-bold text-[#F8FAFC]">
                Active Roles &amp; Expression-of-Interest Tracks
              </h2>
              {store.careers.map((role) => (
                <article key={role.id} className="glass-card-subtle p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full border border-[#A855F7]/30 bg-[#7C3AED]/15 px-3 py-1 font-mono text-[11px] text-[#C084FC]">
                      {role.type}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs text-[#A1A1AA]">
                      <MapPin className="h-3.5 w-3.5 text-[#C084FC]" />
                      <span>{role.mode}</span>
                    </span>
                  </div>

                  <h3 className="mt-3 font-heading text-xl font-bold text-[#F8FAFC]">
                    {role.title}
                  </h3>
                  <p className="mt-1 flex items-center gap-1.5 font-mono text-xs text-[#A1A1AA]">
                    <Layers className="h-3.5 w-3.5 text-[#C084FC]" />
                    <span>{role.vertical}</span>
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA]">{role.summary}</p>
                </article>
              ))}

              <div className="rounded-xl border border-white/10 bg-[#13131A]/70 p-5 text-xs leading-relaxed text-[#A1A1AA]">
                <div className="flex items-center gap-2 font-semibold text-[#F8FAFC]">
                  <Briefcase className="h-4 w-4 text-[#C084FC]" />
                  <span>General Talent Expression of Interest</span>
                </div>
                <p className="mt-1.5">
                  If your skills span assistive hardware, embedded systems, robotics facilitation,
                  or startup mentorship, submit your background using the form alongside.
                </p>
              </div>
            </div>

            <div className="lg:col-span-6">
              <Suspense
                fallback={
                  <div className="glass-card p-8 text-sm text-[#A1A1AA]">
                    Loading application form...
                  </div>
                }
              >
                <UnifiedEnquiryForm
                  whatsappNumber={config.whatsappNumber}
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
