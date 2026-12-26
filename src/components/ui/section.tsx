import type { ReactNode } from "react";
import { Container } from "./container";

type SectionTone = "canvas" | "muted" | "dark";

const TONE_CLASSES: Record<SectionTone, string> = {
  canvas: "bg-canvas text-ink",
  muted: "bg-surface-muted/55 text-ink",
  dark: "bg-ink text-canvas",
};

interface SectionProps {
  children: ReactNode;
  tone?: SectionTone;
  id?: string;
  className?: string;
}

export function Section({
  children,
  tone = "canvas",
  id,
  className = "",
}: SectionProps) {
  return (
    <section
      id={id}
      className={`py-20 lg:py-28 ${TONE_CLASSES[tone]} ${className}`}
    >
      <Container>{children}</Container>
    </section>
  );
}
