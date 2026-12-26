import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface HighlightCardProps {
  eyebrow: string;
  title: string;
  href?: string;
  className?: string;
}

export function HighlightCard({
  eyebrow,
  title,
  href,
  className = "",
}: HighlightCardProps) {
  const baseClasses =
    "group flex items-center justify-between gap-4 rounded-sm border border-border border-l-2 border-l-wood bg-surface px-5 py-3.5 shadow-sm transition-colors";

  const content = (
    <>
      <div>
        <p className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-wood">
          {eyebrow}
        </p>
        <p className="mt-0.5 text-sm font-medium text-ink">{title}</p>
      </div>
      <ArrowRight
        className="h-4 w-4 shrink-0 text-accent transition-transform group-hover:translate-x-1"
        strokeWidth={1.75}
      />
    </>
  );

  if (href) {
    return (
      <Link
        href={href}
        className={`${baseClasses} hover:border-accent/40 ${className}`}
      >
        {content}
      </Link>
    );
  }

  return <div className={`${baseClasses} ${className}`}>{content}</div>;
}
