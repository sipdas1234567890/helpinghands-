import React from "react";
import Link from "next/link";
import { Mail, MapPin, Phone, ShieldCheck, ArrowUpRight } from "lucide-react";
import { BrandLogo } from "@/components/brand/BrandLogo";
import type { SiteConfig } from "@/types/cms";

export function SiteFooter({ config }: { config: SiteConfig }) {
  const hasOperationalDetails = Boolean(
    config.officialEmail || config.officialPhone || config.confirmedLocation || config.legalEntityName
  );

  return (
    <footer className="border-t border-white/10 bg-[#0B0B0F]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand & Positioning */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-flex items-center gap-3">
              <BrandLogo className="h-9 w-9" />
              <div>
                <div className="font-heading text-lg font-bold text-[#F8FAFC]">
                  {config.companyName}
                </div>
                <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#C084FC]">
                  {config.tagline}
                </div>
              </div>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#A1A1AA]">
              {config.companyName} — {config.tagline}. {config.positioning}. Building accessible
              assistive technologies led by GloveCom alongside structured innovation mentorship and
              practical EdTech training.
            </p>
            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#A855F7]/25 bg-[#13131A] px-3.5 py-1.5 text-xs text-[#C084FC]">
              <ShieldCheck className="h-3.5 w-3.5 stroke-[1.6]" />
              <span>Supporting capabilities operate strictly inside our 3 verticals</span>
            </div>
          </div>

          {/* Core Navigation */}
          <div className="lg:col-span-2">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#F8FAFC]">
              Core Pages
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {[
                { label: "Home", href: "/" },
                { label: "About Us", href: "/about" },
                { label: "Services", href: "/services" },
                { label: "Products", href: "/products" },
                { label: "GloveCom", href: "/products/glovecom" },
              ].map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex min-h-[32px] items-center text-[#A1A1AA] transition-colors hover:text-[#F8FAFC]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Programmes & Ecosystem */}
          <div className="lg:col-span-3">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#F8FAFC]">
              Ecosystem & Resources
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {[
                { label: "Programmes", href: "/programmes" },
                { label: "Achievements (2023–2026)", href: "/achievements" },
                { label: "Collaborations", href: "/collaborations" },
                { label: "FAQ", href: "/faq" },
                { label: "Events & Blog", href: "/events" },
                { label: "Careers", href: "/careers" },
              ].map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex min-h-[32px] items-center text-[#A1A1AA] transition-colors hover:text-[#F8FAFC]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Channels & Verified Entity Info */}
          <div className="lg:col-span-3">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#F8FAFC]">
              Contact & Verification
            </h2>

            {hasOperationalDetails ? (
              <div className="mt-4 space-y-3 text-sm text-[#A1A1AA]">
                {config.legalEntityName && (
                  <p className="font-medium text-[#F8FAFC]">{config.legalEntityName}</p>
                )}
                {config.confirmedLocation && (
                  <div className="flex items-start gap-2">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 stroke-[1.6] text-[#C084FC]" />
                    <span>{config.confirmedLocation}</span>
                  </div>
                )}
                {config.officialEmail && (
                  <div className="flex items-center gap-2">
                    <Mail className="h-4 w-4 shrink-0 stroke-[1.6] text-[#C084FC]" />
                    <a
                      href={`mailto:${config.officialEmail}`}
                      className="hover:text-[#F8FAFC] underline-offset-4 hover:underline"
                    >
                      {config.officialEmail}
                    </a>
                  </div>
                )}
                {config.officialPhone && (
                  <div className="flex items-center gap-2">
                    <Phone className="h-4 w-4 shrink-0 stroke-[1.6] text-[#C084FC]" />
                    <a
                      href={`tel:${config.officialPhone}`}
                      className="hover:text-[#F8FAFC]"
                    >
                      {config.officialPhone}
                    </a>
                  </div>
                )}
              </div>
            ) : (
              <div className="mt-4 rounded-xl border border-white/10 bg-[#13131A] p-3.5 text-xs leading-relaxed text-[#A1A1AA]">
                Official registered entity name, confirmed location, direct email, and WhatsApp
                channel details are displayed here upon final Founder sign-off. Use our structured
                enquiry router in the meantime.
              </div>
            )}

            <div className="mt-4">
              <Link
                href="/contact"
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-[10px] border border-[#A855F7]/30 bg-[#13131A] px-4 py-2 text-sm font-medium text-[#F8FAFC] transition-colors hover:border-[#A855F7] hover:bg-[#7C3AED]/15"
              >
                <span>Open Enquiry Form</span>
                <ArrowUpRight className="h-4 w-4 stroke-[1.6]" />
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-8 text-xs text-[#A1A1AA] sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {config.companyName} — {config.tagline}. Primary Market:
            India.
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <Link href="/privacy-policy" className="hover:text-[#F8FAFC]">
              Privacy Policy
            </Link>
            <Link href="/terms-and-conditions" className="hover:text-[#F8FAFC]">
              Terms & Conditions
            </Link>
            <Link href="/blog" className="hover:text-[#F8FAFC]">
              Blog / Insights
            </Link>
            <Link href="/admin" className="hover:text-[#C084FC]">
              Admin CMS
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
