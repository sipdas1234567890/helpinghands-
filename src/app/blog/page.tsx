import React from "react";
import { getSiteConfig, getSiteData } from "@/lib/site-data";
import { createPageMetadata } from "@/lib/seo";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { FinalCtaSection } from "@/components/ui/FinalCtaSection";
import { BlogFilterClient } from "@/components/blog/BlogFilterClient";

export const metadata = createPageMetadata({
  title: "Blog & Insights | Assistive Tech, MVP Execution & EdTech – Helping Hands",
  description:
    "Editorial insights from Helping Hands on customisable assistive technology, hackathon and MVP execution, and practical hardware EdTech.",
  path: "/blog",
});

export default function BlogPage() {
  const config = getSiteConfig();
  const store = getSiteData();

  return (
    <div>
      <section className="border-b border-white/[0.06] bg-architectural-grid py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            as="h1"
            eyebrow="Blog & Insights"
            title="Perspectives on Assistive Technology, Innovation & Practical EdTech"
            description="Articles covering sign-language assistive design, hackathon-to-MVP execution, and hands-on embedded hardware learning."
          />
        </div>
      </section>

      <section className="light-section py-16 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <BlogFilterClient posts={store.blogPosts} />
        </div>
      </section>

      <div className="bg-[#0B0B0F]">
        <FinalCtaSection heading={config.finalCtaHeading} body={config.finalCtaBody} />
      </div>
    </div>
  );
}
