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
      return "border-[#7C3AED]/30 bg-[#F5F3FF] text-[#6D28D9]";
    case "Clinical Validation":
      return "border-[#10B981]/35 bg-[#ECFDF5] text-[#047857]";
    case "Incubation":
      return "border-[#7C3AED]/40 bg-[#EDE9FE] text-[#5B21B6]";
    case "Finalists":
      return "border-slate-300 bg-slate-100 text-slate-800";
    default:
      return "border-slate-200 bg-[#F8FAFC] text-[#475569]";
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
          <div key={stat.label} className="light-card-subtle p-5">
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-[#475569]">
              {stat.label}
            </p>
            <p className="mt-2 font-heading text-3xl font-bold text-[#0B0B0F]">{stat.value}</p>
            <p className="mt-1 text-xs font-medium text-[#6D28D9]">{stat.note}</p>
          </div>
        ))}
      </div>

      {/* Filter Controls */}
      <div className="light-card mt-8 p-5">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#6D28D9]">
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
                    className={`min-h-[40px] rounded-lg px-3.5 py-1.5 font-mono text-xs font-semibold transition-colors ${
                      active
                        ? "bg-[#7C3AED] text-white"
                        : "border border-slate-200 bg-[#F8FAFC] text-[#475569] hover:border-[#7C3AED]/40 hover:text-[#0B0B0F]"
                    }`}
                  >
                    {yr}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex-1 lg:max-w-2xl">
            <div className="text-xs font-semibold uppercase tracking-[0.12em] text-[#6D28D9]">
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
                        : "border border-slate-200 bg-[#F8FAFC] text-[#475569] hover:border-[#7C3AED]/40 hover:text-[#0B0B0F]"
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
      <div className="mt-6 flex items-center justify-between text-sm text-[#475569]">
        <span>
          Showing <strong className="text-[#0B0B0F]">{filtered.length}</strong> of{" "}
          {milestones.length} timeline milestones
        </span>
        {(selectedYear !== "All" || selectedGroup !== "All") && (
          <button
            type="button"
            onClick={() => {
              setSelectedYear("All");
              setSelectedGroup("All");
            }}
            className="text-xs font-semibold text-[#6D28D9] underline underline-offset-4 hover:text-[#0B0B0F]"
          >
            Reset Filters
          </button>
        )}
      </div>

      {/* Chronological Timeline List */}
      {filtered.length === 0 ? (
        <div className="light-card-subtle mt-6 p-8 text-center text-sm text-[#475569]">
          No milestones match the selected year and category combination.
        </div>
      ) : (
        <ol className="relative mt-6 space-y-4 border-l-2 border-[#7C3AED]/25 pl-6 sm:pl-8">
          {filtered.map((item) => {
            const isVerified = item.verificationStatus === "verified";
            return (
              <li key={item.id} className="relative">
                <span
                  aria-hidden="true"
                  className="absolute -left-[31px] top-6 h-3.5 w-3.5 rounded-full border-2 border-white bg-[#7C3AED] sm:-left-[39px]"
                />
                <article className="light-card p-5 transition-colors duration-200 hover:border-[#7C3AED]/40 sm:p-6">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="rounded-md bg-[#0B0B0F] px-2.5 py-1 font-mono text-xs font-semibold text-white">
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
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-[#10B981]/35 bg-[#ECFDF5] px-2.5 py-1 font-mono text-[11px] text-[#047857]">
                        <CheckCircle2 className="h-3.5 w-3.5 stroke-[1.75]" />
                        <span>Documentary Record Verified</span>
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-[#F59E0B]/40 bg-[#FFFBEB] px-2.5 py-1 font-mono text-[11px] text-[#B45309]">
                        <Clock className="h-3.5 w-3.5 stroke-[1.75]" />
                        <span>{item.verificationNote}</span>
                      </span>
                    )}
                  </div>

                  <h3 className="mt-3 font-heading text-lg font-bold text-[#0B0B0F] sm:text-xl">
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
