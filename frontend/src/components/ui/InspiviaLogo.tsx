"use client";

import React from "react";
import Link from "next/link";

interface InspiviaLogoProps {
  className?: string;
  showWordmark?: boolean;
  size?: "sm" | "md" | "lg";
  variant?: "light" | "dark";
  href?: string;
}

export default function InspiviaLogo({
  className = "",
  showWordmark = true,
  size = "md",
  variant = "light",
  href,
}: InspiviaLogoProps) {
  const iconDimensions = {
    sm: 34,
    md: 46,
    lg: 78,
  }[size];

  const textSize = {
    sm: "text-xl",
    md: "text-2xl",
    lg: "text-4xl md:text-5xl",
  }[size];

  const stemColor = variant === "light" ? "#35130D" : "#FFF1E8";
  const wordmarkColor = variant === "light" ? "text-beige" : "text-forest-green";
  const orbitStroke = variant === "light" ? "#35130D" : "#FFF1E8";

  const content = (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      <img src="/mark.png" alt="" width={iconDimensions} height={iconDimensions} className="shrink-0 object-contain mix-blend-multiply" />

      {showWordmark && (
        <span
          className={`font-serif font-bold tracking-tight lowercase leading-none flex items-baseline ${textSize} ${wordmarkColor}`}
        >
          <span>
            <span className="relative inline-block">
              ı
              <span
                className="absolute -top-[0.06em] left-1/2 -translate-x-1/2 w-[0.22em] h-[0.22em] rounded-full"
                style={{ backgroundColor: "#E84B0B" }}
              />
            </span>
            nsp
            <span className="relative inline-block">
              ı
              <span
                className="absolute -top-[0.06em] left-1/2 -translate-x-1/2 w-[0.22em] h-[0.22em] rounded-full"
                style={{ backgroundColor: "#C83E0A" }}
              />
            </span>
            v
            <span className="relative inline-block">
              ı
              <span
                className="absolute -top-[0.06em] left-1/2 -translate-x-1/2 w-[0.22em] h-[0.22em] rounded-full"
                style={{ backgroundColor: "#E84B0B" }}
              />
            </span>
            a
          </span>
        </span>
      )}
    </div>
  );

  if (href) {
    return (
      <Link href={href} className="inline-block" aria-label="Inspivia Home">
        {content}
      </Link>
    );
  }

  return content;
}
