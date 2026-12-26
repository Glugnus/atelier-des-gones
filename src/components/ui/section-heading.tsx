import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Badge } from "./badge";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  actionLabel?: string;
  actionHref?: string;
  theme?: "light" | "dark";
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  actionLabel,
  actionHref,
  theme = "light",
}: SectionHeadingProps) {
  const isDark = theme === "dark";

  return (
    <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
      <div className="max-w-2xl">
        <Badge>{eyebrow}</Badge>
        <h2
          className={`mt-3 font-serif text-3xl font-medium tracking-tight sm:text-4xl ${
            isDark ? "text-canvas" : "text-ink"
          }`}
        >
          {title}
        </h2>
        {description && (
          <p
            className={`mt-3 text-sm leading-relaxed sm:text-base ${
              isDark ? "text-canvas/70" : "text-ink-muted"
            }`}
          >
            {description}
          </p>
        )}
      </div>

      {actionLabel && actionHref && (
        <Link
          href={actionHref}
          className={`group inline-flex shrink-0 items-center gap-2 text-sm font-medium transition-colors ${
            isDark
              ? "text-gold hover:text-canvas"
              : "text-accent hover:text-ink"
          }`}
        >
          {actionLabel}
          <ArrowRight
            className="h-4 w-4 transition-transform group-hover:translate-x-1"
            strokeWidth={1.75}
          />
        </Link>
      )}
    </div>
  );
}
