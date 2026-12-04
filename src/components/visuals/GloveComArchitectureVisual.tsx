"use client";

import React, { useState } from "react";
import { Activity, Cpu, Hand, MessageSquareText, ShieldAlert } from "lucide-react";

interface StageSpec {
  id: string;
  step: string;
  label: string;
  title: string;
  detail: string;
  domain: string;
  icon: "hand" | "cpu" | "activity" | "message";
}

const STAGES: StageSpec[] = [
  {
    id: "capture",
    step: "01",
    label: "Capture",
    title: "Wearable Gesture Sensing",
    detail:
      "Wearable glove form factor captures natural hand and finger movements during real-world interaction.",
    domain: "Wearable Electronics",
    icon: "hand",
  },
  {
    id: "process",
    step: "02",
    label: "Process",
    title: "Embedded Signal Conditioning",
    detail:
      "Onboard embedded systems and signal processing clean and structure gesture streams reliably.",
    domain: "Embedded Systems & PCB",
    icon: "cpu",
  },
  {
    id: "adapt",
    step: "03",
    label: "Adapt",
    title: "Customisable User Calibration",
    detail:
      "Software and AI/ML models support custom adaptation to individual signing contexts rather than rigid templates.",
    domain: "Software & AI/ML",
    icon: "activity",
  },
  {
    id: "output",
    step: "04",
    label: "Bridge",
    title: "Accessible Communication Output",
    detail:
      "Translates recognised gestures into accessible output to support interaction with peers, educators, and clinicians.",
    domain: "Clinical & Care Workflows",
    icon: "message",
  },
];

function StageIcon({ icon }: { icon: StageSpec["icon"] }) {
  switch (icon) {
    case "hand":
      return <Hand className="h-4 w-4 stroke-[1.6]" />;
    case "cpu":
      return <Cpu className="h-4 w-4 stroke-[1.6]" />;
    case "activity":
      return <Activity className="h-4 w-4 stroke-[1.6]" />;
    case "message":
      return <MessageSquareText className="h-4 w-4 stroke-[1.6]" />;
  }
}

export function GloveComArchitectureVisual({ compact = false }: { compact?: boolean }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = STAGES[activeIndex];

  return (
    <div className="glass-card relative overflow-hidden p-5 sm:p-6">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[#7C3AED]/20 blur-3xl"
      />

      <div className="relative flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-4">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#C084FC]">
            Flagship Assistive System • Initiated 2023
          </p>
          <p className="mt-1 font-heading text-base font-semibold text-[#F8FAFC] sm:text-lg">
            GloveCom — Interaction Architecture
          </p>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#10B981]/30 bg-[#10B981]/10 px-3 py-1 font-mono text-[11px] text-[#10B981]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#10B981]" />
          2026 Pilot Validation
        </span>
      </div>

      {/* Minimal Technical Schematic SVG */}
      {!compact && (
        <div className="relative my-5 rounded-xl border border-white/[0.08] bg-[#0B0B0F]/80 p-4">
          <svg
            viewBox="0 0 640 150"
            className="h-auto w-full"
            role="img"
            aria-label="Conceptual signal pipeline from wearable glove gesture capture to accessible communication output"
          >
            <defs>
              <linearGradient id="hhPipeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#7C3AED" stopOpacity="0.4" />
                <stop offset="50%" stopColor="#A855F7" stopOpacity="0.95" />
                <stop offset="100%" stopColor="#C084FC" stopOpacity="0.4" />
              </linearGradient>
            </defs>

            {/* Connecting transmission line */}
            <line
              x1="80"
              y1="62"
              x2="560"
              y2="62"
              stroke="url(#hhPipeGrad)"
              strokeWidth="2"
              strokeDasharray="6 4"
            />

            {STAGES.map((stage, idx) => {
              const cx = 80 + idx * 160;
              const isSelected = idx === activeIndex;
              return (
                <g key={stage.id}>
                  {isSelected && (
                    <circle
                      cx={cx}
                      cy={62}
                      r="34"
                      fill="rgba(168, 85, 247, 0.14)"
                      stroke="rgba(168, 85, 247, 0.45)"
                      strokeWidth="1"
                    />
                  )}
                  <circle
                    cx={cx}
                    cy={62}
                    r="24"
                    fill={isSelected ? "#7C3AED" : "#13131A"}
                    stroke={isSelected ? "#C084FC" : "rgba(248, 250, 252, 0.18)"}
                    strokeWidth="1.5"
                  />
                  <text
                    x={cx}
                    y={66}
                    textAnchor="middle"
                    fill="#F8FAFC"
                    fontSize="12"
                    fontFamily="monospace"
                    fontWeight="600"
                  >
                    {stage.step}
                  </text>
                  <text
                    x={cx}
                    y={116}
                    textAnchor="middle"
                    fill={isSelected ? "#F8FAFC" : "#A1A1AA"}
                    fontSize="12"
                    fontFamily="sans-serif"
                    fontWeight={isSelected ? "600" : "500"}
                  >
                    {stage.label}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
      )}

      {/* Interactive Stage Selectors */}
      <div className={`grid grid-cols-2 gap-2 sm:grid-cols-4 ${compact ? "mt-4" : ""}`}>
        {STAGES.map((stage, index) => {
          const selected = index === activeIndex;
          return (
            <button
              key={stage.id}
              type="button"
              onClick={() => setActiveIndex(index)}
              aria-pressed={selected}
              className={`flex min-h-[44px] items-center justify-center gap-2 rounded-xl border px-3 py-2 text-xs font-medium transition-colors duration-200 ${
                selected
                  ? "border-[#A855F7] bg-[#7C3AED]/25 text-[#F8FAFC]"
                  : "border-white/10 bg-[#13131A] text-[#A1A1AA] hover:border-white/25 hover:text-[#F8FAFC]"
              }`}
            >
              <StageIcon icon={stage.icon} />
              <span>{stage.label}</span>
            </button>
          );
        })}
      </div>

      {/* Active Stage Explanation */}
      <div className="mt-4 rounded-xl border border-white/10 bg-[#13131A]/90 p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-xs uppercase tracking-[0.1em] text-[#C084FC]">
            Stage {current.step} • {current.domain}
          </span>
        </div>
        <h3 className="mt-1.5 font-heading text-base font-semibold text-[#F8FAFC]">
          {current.title}
        </h3>
        <p className="mt-1.5 text-sm leading-relaxed text-[#A1A1AA]">{current.detail}</p>
      </div>

      <div className="mt-4 flex items-start gap-2 text-[11px] leading-relaxed text-[#A1A1AA]">
        <ShieldAlert className="mt-0.5 h-3.5 w-3.5 shrink-0 stroke-[1.6] text-[#F59E0B]" />
        <span>
          Conceptual interaction flow. Verified sensor specs, output formats, and official prototype
          photography are pending Founder engineering sign-off.
        </span>
      </div>
    </div>
  );
}
