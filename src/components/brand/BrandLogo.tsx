import React from "react";

export function BrandLogo({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect
        x="1"
        y="1"
        width="38"
        height="38"
        rx="10"
        fill="#13131A"
        stroke="rgba(168, 85, 247, 0.36)"
        strokeWidth="1.5"
      />
      {/* Interlocking assistive bridge arcs representing hand-gesture-to-voice translation */}
      <path
        d="M11 26V16.5C11 13.4624 13.4624 11 16.5 11H18.5"
        stroke="#F8FAFC"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M29 14V23.5C29 26.5376 26.5376 29 23.5 29H21.5"
        stroke="#A855F7"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M16 20H24"
        stroke="#C084FC"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <circle cx="20" cy="14" r="2" fill="#7C3AED" />
      <circle cx="20" cy="26" r="2" fill="#C084FC" />
    </svg>
  );
}
