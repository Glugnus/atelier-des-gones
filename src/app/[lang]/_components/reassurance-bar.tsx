import { Compass, Hammer, Package, TreePine } from "lucide-react";
import { Container } from "@/components/ui/container";
import type { Dictionary } from "@/i18n/get-dictionary";

interface ReassuranceBarProps {
  copy: Dictionary["reassurance"];
}

export function ReassuranceBar({ copy }: ReassuranceBarProps) {
  const items = [
    { icon: Hammer, title: copy.handmadeTitle, description: copy.handmadeDescription },
    { icon: TreePine, title: copy.woodTitle, description: copy.woodDescription },
    { icon: Package, title: copy.stockTitle, description: copy.stockDescription },
    { icon: Compass, title: copy.bespokeTitle, description: copy.bespokeDescription },
  ];

  return (
    <section aria-label={copy.ariaLabel} className="border-b border-border bg-surface/70">
      <Container className="grid grid-cols-1 gap-6 py-8 sm:grid-cols-2 lg:grid-cols-4">
        {items.map(({ icon: Icon, title, description }) => (
          <div key={title} className="flex items-start gap-3.5">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-surface-muted text-accent">
              <Icon className="h-4 w-4" strokeWidth={1.75} />
            </span>
            <div>
              <h2 className="text-sm font-semibold text-ink">{title}</h2>
              <p className="mt-0.5 text-xs leading-relaxed text-ink-muted">
                {description}
              </p>
            </div>
          </div>
        ))}
      </Container>
    </section>
  );
}
