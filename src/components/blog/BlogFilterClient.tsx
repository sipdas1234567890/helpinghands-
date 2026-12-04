"use client";

import React, { useState } from "react";
import { BookOpen, Clock, Tag } from "lucide-react";
import type { BlogPost } from "@/types/cms";

export function BlogFilterClient({ posts }: { posts: BlogPost[] }) {
  const categories = ["All", ...Array.from(new Set(posts.map((p) => p.category)))];
  const [activeCategory, setActiveCategory] = useState("All");
  const [expandedId, setExpandedId] = useState<string | null>(posts[0]?.id ?? null);

  const visible =
    activeCategory === "All" ? posts : posts.filter((p) => p.category === activeCategory);

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {categories.map((cat) => {
          const active = activeCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              aria-pressed={active}
              className={`min-h-[42px] rounded-xl px-4 py-2 text-xs font-medium transition-colors sm:text-sm ${
                active
                  ? "bg-[#7C3AED] text-white"
                  : "border border-white/10 bg-[#13131A] text-[#A1A1AA] hover:border-white/25 hover:text-[#F8FAFC]"
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      <div className="mt-8 space-y-6">
        {visible.map((post) => {
          const isOpen = expandedId === post.id;
          return (
            <article key={post.id} className="glass-card p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-3 text-xs text-[#A1A1AA]">
                <span className="rounded-full border border-[#A855F7]/30 bg-[#7C3AED]/15 px-3 py-1 font-mono text-[#C084FC]">
                  {post.category}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5 text-[#C084FC]" />
                  <span>{post.readingTime}</span>
                </span>
                <span>• {post.publishedLabel}</span>
              </div>

              <h2 className="mt-4 font-heading text-2xl font-bold text-[#F8FAFC] sm:text-3xl">
                {post.title}
              </h2>
              <p className="measure-prose mt-3 text-base leading-relaxed text-[#A1A1AA]">
                {post.excerpt}
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                {post.tags.map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center gap-1 rounded-md border border-white/10 bg-[#0B0B0F] px-2.5 py-1 font-mono text-[11px] text-[#A1A1AA]"
                  >
                    <Tag className="h-3 w-3 text-[#C084FC]" />
                    <span>{tag}</span>
                  </span>
                ))}
              </div>

              {isOpen && (
                <div className="mt-6 space-y-4 border-t border-white/10 pt-5 text-sm leading-[1.75] text-[#F8FAFC] sm:text-base">
                  {post.contentParagraphs.map((para, i) => (
                    <p key={i} className="measure-prose text-[#A1A1AA]">
                      {para}
                    </p>
                  ))}
                </div>
              )}

              <div className="mt-5">
                <button
                  type="button"
                  onClick={() => setExpandedId(isOpen ? null : post.id)}
                  className="inline-flex min-h-[40px] items-center gap-2 text-sm font-semibold text-[#C084FC] hover:text-[#F8FAFC]"
                >
                  <BookOpen className="h-4 w-4 stroke-[1.6]" />
                  <span>{isOpen ? "Collapse Article" : "Read Full Insight"}</span>
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
