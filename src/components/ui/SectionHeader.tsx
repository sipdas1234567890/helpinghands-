import React from "react";

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
  as?: "h1" | "h2";
  align?: "left" | "center";
  tone?: "dark" | "light";
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  as = "h2",
  align = "left",
  tone = "dark",
}: SectionHeaderProps) {
  const isCentered = align === "center";
  const isLight = tone === "light";

  const eyebrowColor = isLight ? "text-[#6D28D9]" : "text-[#C084FC]";
  const titleColor = isLight ? "text-[#0B0B0F]" : "text-[#F8FAFC]";
  const descColor = isLight ? "text-[#475569]" : "text-[#A1A1AA]";

  return (
    <div className={isCentered ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      <p className={`font-mono text-xs font-semibold uppercase tracking-[0.14em] ${eyebrowColor}`}>
        {eyebrow}
      </p>
      {as === "h1" ? (
        <h1
          className={`mt-3 font-heading text-4xl font-bold leading-[1.1] sm:text-5xl lg:text-[56px] ${titleColor}`}
        >
          {title}
        </h1>
      ) : (
        <h2
          className={`mt-3 font-heading text-3xl font-bold leading-[1.18] sm:text-[38px] ${titleColor}`}
        >
          {title}
        </h2>
      )}
      {description && (
        <p
          className={`measure-prose mt-4 text-base leading-[1.65] sm:text-lg ${descColor} ${
            isCentered ? "mx-auto" : ""
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
