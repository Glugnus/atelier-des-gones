import Image from "next/image";
import type { Locale } from "@/i18n/config";
import type { BespokeProject } from "../data/mock-projects";

interface BespokeCardProps {
  project: BespokeProject;
  lang: Locale;
}

export function BespokeCard({ project, lang }: BespokeCardProps) {
  return (
    <article className="group flex flex-col">
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-border bg-surface">
        <Image
          src={project.image}
          alt={project.title[lang]}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-gold">
        {project.category[lang]}
      </p>
      <h3 className="mt-1 font-serif text-2xl font-medium text-ink">
        {project.title[lang]}
      </h3>
      <p className="mt-1 text-xs text-ink-muted">{project.materials[lang]}</p>
    </article>
  );
}
