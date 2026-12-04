"use client";

import React, { useMemo, useState } from "react";
import { Award, CheckCircle2, Clock, Filter, Sparkles, Stethoscope, Trophy } from "lucide-react";
import type { AchievementFilterGroup, AchievementMilestone } from "@/types/cms";

const YEARS: Array<"All" | 2026 | 2025 | 2024 | 2023> = ["All", 2026, 2025, 2024, 2023];

const GROUPS: Array<"All" | AchievementFilterGroup> = [
  "All",
  "Wins",
  "Finalists",
  "Incubation",
  "Clinical Validation",
  "Showcases & Events",
  "Recognition & Awards",
  "Product Milestones",
];

function getGroupBadgeStyle(group: AchievementFilterGroup): string {
  switch (group) {
    case "Wins":
      return "border-[#A855F7]/40 bg-[#7C3AED]/20 text-[#C084FC]";
    case "Clinical Validation":
      return "border-[#10B981]/40 bg-[#10B981]/15 text-[#10B981]";
    case "Incubation":
      return "border-[#A855F7]/50 bg-[#A855F7]/20 text-[#F8FAFC]";
    case "Finalists":
      return "border-white/20 bg-white/[0.06] text-[#F8FAFC]";
    default:
      return "border-white/15 bg-[#13131A] text-[#A1A1AA]";
  }
}

function GroupIcon({ group }: { group: AchievementFilterGroup }) {
  switch (group) {
    case "Wins":
      return <Trophy className="h-4 w-4 stroke-[1.6]" />;
    case "Clinical Validation":
      return <Stethoscope className="h-4 w-4 stroke-[1.6]" />;
    case "Incubation":
      return <Sparkles className="h-4 w-4 stroke-[1.6]" />;
    default:
      return <Award className="h-4 w-4 stroke-[1.6]" />;
  }
}

export function AchievementsTimelineClient({
  milestones,
}: {
  milestones: AchievementMilestone[];
}) {
  const [selectedYear, setSelectedYear] = useState<"All" | 2026 | 2025 | 2024 | 2023>("All");
  const [selectedGroup, setSelectedGroup] = useState<"All" | AchievementFilterGroup>("All");

  const filtered = useMemo(() => {
    return milestones
      .filter((item) => (selectedYear === "All" ? true : item.year === selectedYear))
      .filter((item) => (selectedGroup === "All" ? true : item.filterGroup === selectedGroup))
      .sort((a, b) => b.year - a.year);
  }, [milestones, selectedYear, selectedGroup]);

  const counts = useMemo(() => {
    const wins = milestones.filter((m) => m.filterGroup === "Wins").length;
    const finalists = milestones.filter((m) => m.filterGroup === "Finalists").length;
    const verified = milestones.filter((m) => m.verificationStatus === "verified").length;
    return { total: milestones.length, wins, finalists, verified };
  }, [milestones]);

  return (
    <div>
      {/* Transparent Summary Counts */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: "Documented Timeline Items", value: `${counts.total}`, note: "2023 – 2026" },
          { label: "Competition & Pitch Wins", value: `${counts.wins}`, note: "State & National" },
          { label: "National Finalist Showcases", value: `${counts.finalists}`, note: "Explicitly separated" },
          {
            label: "Certificate Sign-Off Status",
            value: `${counts.verified}/${counts.total}`,
            note: "Documentary audit",
          },
        ].map((stat) => (
          <div key={stat.label} className="glass-card-subtle p-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#A1A1AA]">
              {stat.label}
            </p>
            <p className="mt-2 font-heading text-3xl font-bold text-[#F8FAFC]">{stat.value}</p>
            <p className="mt-1 text-xs text-[#C084FC]">{stat.note}</p>
          </div>
        ))}
      </div>

      {/* Filter Controls */}
      <div className="glass-card mt-8 p-5">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.12em] text-[#C084FC]">
              <Filter className="h-3.5 w-3.5 stroke-[1.6]" />
              <span>Filter by Year</span>
            </div>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {YEARS.map((yr) => {
                const active = selectedYear === yr;
                return (
                  <button
                    key={yr}
                    type="button"
                    onClick={() => setSelectedYear(yr)}
                    aria-pressed={active}
                    className={`min-h-[40px] rounded-lg px-3.5 py-1.5 font-mono text-xs font-medium transition-colors ${
                      active
                        ? "bg-[#7C3AED] text-white"
                        : "border border-white/10 bg-[#13131A] text-[#A1A1AA] hover:border-white/25 hover:text-[#F8FAFC]"
                    }`}
                  >
                    {yr}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex-1 lg:max-w-2xl">
            <div className="text-xs font-medium uppercase tracking-[0.12em] text-[#C084FC]">
              Filter by Recognition Category
            </div>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {GROUPS.map((group) => {
                const active = selectedGroup === group;
                return (
                  <button
                    key={group}
                    type="button"
                    onClick={() => setSelectedGroup(group)}
                    aria-pressed={active}
                    className={`min-h-[40px] rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                      active
                        ? "bg-[#7C3AED] text-white"
                        : "border border-white/10 bg-[#13131A] text-[#A1A1AA] hover:border-white/25 hover:text-[#F8FAFC]"
                    }`}
                  >
                    {group}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Results Count */}
      <div className="mt-6 flex items-center justify-between text-sm text-[#A1A1AA]">
        <span>
          Showing <strong className="text-[#F8FAFC]">{filtered.length}</strong> of{" "}
          {milestones.length} timeline milestones
        </span>
        {(selectedYear !== "All" || selectedGroup !== "All") && (
          <button
            type="button"
            onClick={() => {
              setSelectedYear("All");
              setSelectedGroup("All");
            }}
            className="text-xs font-medium text-[#C084FC] underline underline-offset-4 hover:text-[#F8FAFC]"
          >
            Reset Filters
          </button>
        )}
      </div>

      {/* Chronological Timeline List */}
      {filtered.length === 0 ? (
        <div className="glass-card-subtle mt-6 p-8 text-center text-sm text-[#A1A1AA]">
          No milestones match the selected year and category combination.
        </div>
      ) : (
        <ol className="relative mt-6 space-y-4 border-l border-[#A855F7]/25 pl-6 sm:pl-8">
          {filtered.map((item) => {
            const isVerified = item.verificationStatus === "verified";
            return (
              <li key={item.id} className="relative">
                <span
                  aria-hidden="true"
                  className="absolute -left-[31px] top-6 h-3.5 w-3.5 rounded-full border-2 border-[#0B0B0F] bg-[#A855F7] sm:-left-[39px]"
                />
                <article className="glass-card-subtle p-5 transition-colors duration-200 hover:border-[#A855F7]/35 sm:p-6">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="rounded-md bg-white/[0.06] px-2.5 py-1 font-mono text-xs font-semibold text-[#F8FAFC]">
                        {item.year}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium ${getGroupBadgeStyle(
                          item.filterGroup
                        )}`}
                      >
                        <GroupIcon group={item.filterGroup} />
                        <span>{item.category}</span>
                      </span>
                    </div>

                    {isVerified ? (
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-[#10B981]/35 bg-[#10B981]/10 px-2.5 py-1 font-mono text-[11px] text-[#10B981]">
                        <CheckCircle2 className="h-3.5 w-3.5 stroke-[1.75]" />
                        <span>Documentary Record Verified</span>
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-[#F59E0B]/30 bg-[#F59E0B]/10 px-2.5 py-1 font-mono text-[11px] text-[#F59E0B]">
                        <Clock className="h-3.5 w-3.5 stroke-[1.75]" />
                        <span>{item.verificationNote}</span>
                      </span>
                    )}
                  </div>

                  <h3 className="mt-3 font-heading text-lg font-semibold text-[#F8FAFC] sm:text-xl">
                    {item.title}
                  </h3>
                </article>
              </li>
            );
          })}
        </ol>
      )}
    </div>
  );
}
