import { ArrowRight } from "lucide-react";
import { ButtonLink } from "./button";

interface CtaBannerProps {
  title: string;
  description: string;
  actionLabel: string;
  actionHref: string;
  className?: string;
}

export function CtaBanner({
  title,
  description,
  actionLabel,
  actionHref,
  className = "",
}: CtaBannerProps) {
  return (
    <div
      className={`flex flex-col items-start justify-between gap-6 rounded-2xl border border-border bg-surface p-8 sm:flex-row sm:items-center sm:p-10 ${className}`}
    >
      <div className="max-w-xl">
        <h3 className="font-serif text-2xl font-medium text-ink sm:text-3xl">
          {title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-ink-muted">
          {description}
        </p>
      </div>
      <ButtonLink href={actionHref} variant="primary" className="shrink-0">
        {actionLabel}
        <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
      </ButtonLink>
    </div>
  );
}
