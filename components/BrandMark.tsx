import React from "react";

interface BrandMarkProps {
  className?: string;
  variant?: "dark" | "light";
  showText?: boolean;
}

export function BrandMark({
  className = "",
  variant = "dark",
  showText = true,
}: BrandMarkProps) {
  const isLight = variant === "light";

  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <svg
        width="32"
        height="32"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Minimal sun + horizon mark */}
        <circle
          cx="18"
          cy="18"
          r="17"
          fill={isLight ? "rgba(248, 245, 235, 0.12)" : "#173B35"}
        />
        <circle cx="18" cy="18" r="6" fill="#F5C451" />
        <g stroke={isLight ? "#F5C451" : "#F8F5EB"} strokeWidth="1.6" strokeLinecap="round">
          <line x1="18" y1="6.5" x2="18" y2="9.2" />
          <line x1="18" y1="26.8" x2="18" y2="29.5" />
          <line x1="6.5" y1="18" x2="9.2" y2="18" />
          <line x1="26.8" y1="18" x2="29.5" y2="18" />
          <line x1="9.9" y1="9.9" x2="11.8" y2="11.8" />
          <line x1="24.2" y1="24.2" x2="26.1" y2="26.1" />
          <line x1="26.1" y1="9.9" x2="24.2" y2="11.8" />
          <line x1="11.8" y1="24.2" x2="9.9" y2="26.1" />
        </g>
      </svg>
      {showText && (
        <span
          className={`font-display text-xl sm:text-2xl font-semibold tracking-tight ${
            isLight ? "text-cream" : "text-forest"
          }`}
        >
          Sun<span className={isLight ? "text-sunshine" : "text-forest-light"}>Cart</span>
        </span>
      )}
    </span>
  );
}
