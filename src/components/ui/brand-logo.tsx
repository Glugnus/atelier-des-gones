import Image from "next/image";
import Link from "next/link";
import { withLocale, type Locale } from "@/i18n/config";

interface BrandLogoProps {
  lang: Locale;
  variant?: "light" | "dark";
  subtitle: string;
  logoAlt: string;
  onClick?: () => void;
  priority?: boolean;
}

export function BrandLogo({
  lang,
  variant = "light",
  subtitle,
  logoAlt,
  onClick,
  priority = false,
}: BrandLogoProps) {
  const isDark = variant === "dark";

  return (
    <Link
      href={withLocale(lang, "/")}
      onClick={onClick}
      className="group inline-flex items-center gap-3"
    >
      <span
        className={`relative h-11 w-11 shrink-0 overflow-hidden rounded-full ring-1 transition-transform duration-300 group-hover:scale-105 ${
          isDark ? "ring-gold/50" : "ring-gold/40"
        }`}
      >
        <Image
          src="/images/logo-adg.jpg"
          alt={logoAlt}
          fill
          sizes="44px"
          className="object-cover scale-[1.12]"
          priority={priority}
        />
      </span>
      <div className="flex flex-col leading-none">
        <span
          className={`font-serif text-xl font-semibold tracking-tight sm:text-2xl ${
            isDark ? "text-canvas" : "text-ink"
          }`}
        >
          L’Atelier des Gônes
        </span>
        <span
          className={`mt-1 text-[10px] uppercase tracking-[0.2em] ${
            isDark ? "text-gold" : "text-ink-muted"
          }`}
        >
          {subtitle}
        </span>
      </div>
    </Link>
  );
}
