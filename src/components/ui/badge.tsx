import type { ReactNode } from "react";

interface BadgeProps {
  children: ReactNode;
  variant?: "eyebrow" | "pill" | "pill-dark";
  className?: string;
}

export function Badge({
  children,
  variant = "eyebrow",
  className = "",
}: BadgeProps) {
  if (variant === "eyebrow") {
    return (
      <p
        className={`inline-flex items-center gap-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-gold ${className}`}
      >
        <span className="h-px w-6 bg-gold" aria-hidden="true" />
        {children}
      </p>
    );
  }

  const pillClasses =
    variant === "pill-dark"
      ? "border border-gold/30 bg-walnut/85 text-canvas"
      : "border border-border bg-surface text-ink";

  return (
    <span
      className={`inline-flex items-center rounded-sm px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.14em] ${pillClasses} ${className}`}
    >
      {children}
    </span>
  );
}
