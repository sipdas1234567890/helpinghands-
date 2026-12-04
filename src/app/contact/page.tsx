import React, { Suspense } from "react";
import Link from "next/link";
import { Mail, MapPin, MessageCircle, Phone, ShieldCheck, Globe } from "lucide-react";
import { getSiteConfig } from "@/lib/site-data";
import { createPageMetadata } from "@/lib/seo";
import { ENQUIRY_TYPE_OPTIONS } from "@/lib/validation";
import { buildWhatsappUrl } from "@/lib/whatsapp";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { UnifiedEnquiryForm } from "@/components/forms/UnifiedEnquiryForm";

export const metadata = createPageMetadata({
  title: "Contact Helping Hands | Enquiries, Pilots, Programmes & Partnerships",
  description:
    "Contact Helping Hands for GloveCom and assistive technology enquiries, hackathon and startup mentorship, EdTech training programmes, or institutional partnerships.",
  path: "/contact",
});

export default function ContactPage() {
  const config = getSiteConfig();
  const generalWhatsappUrl = buildWhatsappUrl(config.whatsappNumber, "general");

  const confirmedSocials = [
    { label: "LinkedIn", href: config.socialLinks.linkedin },
    { label: "Instagram", href: config.socialLinks.instagram },
    { label: "YouTube", href: config.socialLinks.youtube },
    { label: "X / Twitter", href: config.socialLinks.x },
  ].filter((s) => Boolean(s.href));

  return (
    <div>
      {/* Dark Hero */}
      <section className="border-b border-white/[0.06] bg-architectural-grid py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            as="h1"
            eyebrow="Contact & Enquiry Routing"
            title="Connect With Helping Hands"
            description="Use our structured enquiry router for GloveCom clinical pilots, hackathon and startup mentorship, school or college EdTech programmes, and institutional partnerships."
          />

          {/* Quick Category Pre-Selection Chips */}
          <div className="mt-7 flex flex-wrap gap-2">
            {ENQUIRY_TYPE_OPTIONS.slice(0, 5).map((opt) => (
              <Link
                key={opt.value}
                href={`/contact?type=${opt.value}`}
                className="inline-flex min-h-[38px] items-center rounded-lg border border-white/15 bg-[#13131A] px-3.5 py-1.5 text-xs font-medium text-[#F8FAFC] transition-colors hover:border-[#A855F7]"
              >
                {opt.label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Light Contact Form & Direct Channels */}
      <section className="light-section-tinted py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <Suspense
                fallback={
                  <div className="light-card p-8 text-sm text-[#475569]">
                    Loading enquiry form...
                  </div>
                }
              >
                <UnifiedEnquiryForm
                  whatsappNumber={config.whatsappNumber}
                  officialEmail={config.officialEmail}
                  sourcePage="/contact"
                />
              </Suspense>
            </div>

            <div className="space-y-6 lg:col-span-5">
              <div className="light-card p-6 sm:p-7">
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#6D28D9]">
                  Direct Channels
                </p>
                <h2 className="mt-2 font-heading text-xl font-bold text-[#0B0B0F]">
                  Verified Contact Information
                </h2>

                <div className="mt-5 space-y-4 text-sm">
                  {config.officialEmail ? (
                    <div className="flex items-start gap-3">
                      <Mail className="mt-0.5 h-4 w-4 shrink-0 stroke-[1.6] text-[#6D28D9]" />
                      <div>
                        <p className="text-xs text-[#475569]">Official Email</p>
                        <a
                          href={`mailto:${config.officialEmail}`}
                          className="font-medium text-[#0B0B0F] hover:text-[#6D28D9]"
                        >
                          {config.officialEmail}
                        </a>
                      </div>
                    </div>
                  ) : null}

                  {config.officialPhone ? (
                    <div className="flex items-start gap-3">
                      <Phone className="mt-0.5 h-4 w-4 shrink-0 stroke-[1.6] text-[#6D28D9]" />
                      <div>
                        <p className="text-xs text-[#475569]">Official Phone</p>
                        <a
                          href={`tel:${config.officialPhone}`}
                          className="font-medium text-[#0B0B0F] hover:text-[#6D28D9]"
                        >
                          {config.officialPhone}
                        </a>
                      </div>
                    </div>
                  ) : null}

                  {config.confirmedLocation ? (
                    <div className="flex items-start gap-3">
                      <MapPin className="mt-0.5 h-4 w-4 shrink-0 stroke-[1.6] text-[#6D28D9]" />
                      <div>
                        <p className="text-xs text-[#475569]">Confirmed Location</p>
                        <p className="font-medium text-[#0B0B0F]">{config.confirmedLocation}</p>
                      </div>
                    </div>
                  ) : null}

                  {generalWhatsappUrl ? (
                    <div className="pt-2">
                      <a
                        href={generalWhatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-[10px] border border-[#10B981]/50 bg-[#ECFDF5] px-4 py-2.5 text-sm font-semibold text-[#047857] hover:bg-[#D1FAE5]"
                      >
                        <MessageCircle className="h-4 w-4 stroke-[1.75]" />
                        <span>Direct WhatsApp Chat</span>
                      </a>
                    </div>
                  ) : null}

                  {!config.officialEmail &&
                    !config.officialPhone &&
                    !config.confirmedLocation &&
                    !generalWhatsappUrl && (
                      <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 text-xs leading-relaxed text-[#475569]">
                        <p className="font-semibold text-[#0B0B0F]">
                          Confirmed Direct Channels Pending Founder Sign-Off
                        </p>
                        <p className="mt-1.5">
                          Official email, phone/WhatsApp number, confirmed office/lab location, and
                          social URLs will appear here upon final Founder sign-off. You can prepare
                          and copy a structured enquiry using the form alongside.
                        </p>
                      </div>
                    )}

                  {confirmedSocials.length > 0 && (
                    <div className="border-t border-slate-100 pt-4">
                      <p className="mb-2 flex items-center gap-1.5 text-xs font-medium text-[#475569]">
                        <Globe className="h-3.5 w-3.5 text-[#6D28D9]" />
                        <span>Official Social Channels</span>
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {confirmedSocials.map((social) => (
                          <a
                            key={social.label}
                            href={social.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="rounded-lg border border-slate-200 bg-[#F8FAFC] px-3 py-1.5 text-xs text-[#0B0B0F] hover:border-[#7C3AED]"
                          >
                            {social.label}
                          </a>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Enquiry Routing Reference */}
              <div className="light-card p-6 sm:p-7">
                <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#6D28D9]">
                  <ShieldCheck className="h-4 w-4 stroke-[1.6]" />
                  <span>Supported Enquiry Categories</span>
                </div>
                <ul className="mt-4 space-y-2.5 text-xs leading-relaxed text-[#475569]">
                  {ENQUIRY_TYPE_OPTIONS.map((opt) => (
                    <li key={opt.value} className="border-b border-slate-100 pb-2 last:border-0">
                      <span className="font-semibold text-[#0B0B0F]">{opt.label}:</span>{" "}
                      {opt.description}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
