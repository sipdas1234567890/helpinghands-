import React from "react";
import Link from "next/link";
import { ArrowRight, Calendar, MapPin } from "lucide-react";
import { getSiteConfig, getSiteData } from "@/lib/site-data";
import { createPageMetadata } from "@/lib/seo";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { FinalCtaSection } from "@/components/ui/FinalCtaSection";

export const metadata = createPageMetadata({
  title: "Events, Workshops & Pilot Sessions | Helping Hands",
  description:
    "Explore institutional hackathon bootcamps, hands-on embedded systems and IoT workshops, summits, and GloveCom clinical pilot evaluation sessions.",
  path: "/events",
});

export default function EventsPage() {
  const config = getSiteConfig();
  const store = getSiteData();

  return (
    <div>
      <section className="border-b border-white/[0.06] bg-architectural-grid py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            as="h1"
            eyebrow="Events & Active Schedule"
            title="Workshops, Bootcamps, Summits & Pilot Evaluations"
            description="Active institutional workshop tracks, campus hackathon bootcamps, and scheduled GloveCom validation initiatives."
          />
        </div>
      </section>

      <section className="light-section py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 lg:grid-cols-3">
            {store.events.map((evt) => (
              <article key={evt.id} className="light-card flex flex-col justify-between p-6 sm:p-7">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs font-semibold uppercase tracking-[0.1em] text-[#6D28D9]">
                      {evt.category}
                    </span>
                    <span className="rounded-full border border-[#10B981]/35 bg-[#ECFDF5] px-2.5 py-0.5 font-mono text-[10px] font-medium text-[#047857]">
                      {evt.status}
                    </span>
                  </div>

                  <h2 className="mt-3 font-heading text-xl font-bold text-[#0B0B0F]">{evt.title}</h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#475569]">{evt.summary}</p>

                  <div className="mt-5 space-y-2 border-t border-slate-100 pt-4 text-xs text-[#475569]">
                    <div className="flex items-center gap-2">
                      <Calendar className="h-3.5 w-3.5 text-[#6D28D9]" />
                      <span>{evt.dateLabel}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="h-3.5 w-3.5 text-[#6D28D9]" />
                      <span>{evt.modeOrLocation}</span>
                    </div>
                  </div>
                </div>

                <div className="mt-6">
                  <Link
                    href={`/contact?type=${evt.ctaType}`}
                    className="inline-flex min-h-[42px] items-center gap-1.5 text-sm font-semibold text-[#6D28D9] hover:text-[#0B0B0F]"
                  >
                    <span>Request Session / Register Interest</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </article>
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
