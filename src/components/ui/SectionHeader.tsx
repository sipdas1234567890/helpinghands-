import React from "react";

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
  as?: "h1" | "h2";
  align?: "left" | "center";
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  as = "h2",
  align = "left",
}: SectionHeaderProps) {
  const isCentered = align === "center";

  return (
    <div className={isCentered ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      <p className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-[#C084FC]">
        {eyebrow}
      </p>
      {as === "h1" ? (
        <h1 className="mt-3 font-heading text-4xl font-bold leading-[1.1] text-[#F8FAFC] sm:text-5xl lg:text-[56px]">
          {title}
        </h1>
      ) : (
        <h2 className="mt-3 font-heading text-3xl font-bold leading-[1.18] text-[#F8FAFC] sm:text-[38px]">
          {title}
        </h2>
      )}
      {description && (
        <p
          className={`measure-prose mt-4 text-base leading-[1.65] text-[#A1A1AA] sm:text-lg ${
            isCentered ? "mx-auto" : ""
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
