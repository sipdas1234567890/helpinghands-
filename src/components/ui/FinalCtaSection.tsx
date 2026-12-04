import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function FinalCtaSection({
  heading,
  body,
}: {
  heading: string;
  body: string;
}) {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <div className="glass-card relative overflow-hidden p-8 sm:p-12 lg:p-14">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-[#7C3AED]/20 blur-3xl"
        />
        <div className="relative flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#C084FC]">
              Get Started With Helping Hands
            </p>
            <h2 className="mt-3 font-heading text-2xl font-bold leading-tight text-[#F8FAFC] sm:text-4xl">
              {heading}
            </h2>
            <p className="measure-prose mt-4 text-base text-[#A1A1AA] sm:text-lg">{body}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/contact"
              className="inline-flex min-h-[46px] items-center gap-2 rounded-[10px] bg-[#7C3AED] px-6 py-3 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#A855F7]"
            >
              <span>Get in Touch</span>
              <ArrowRight className="h-4 w-4 stroke-[1.75]" />
            </Link>
            <Link
              href="/collaborations"
              className="inline-flex min-h-[46px] items-center gap-2 rounded-[10px] border border-white/15 bg-[#13131A] px-6 py-3 text-sm font-medium text-[#F8FAFC] transition-colors duration-200 hover:border-[#A855F7]/50"
            >
              <span>Explore Partnerships</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
