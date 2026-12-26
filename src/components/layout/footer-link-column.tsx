import Link from "next/link";
import type { NavLinkItem } from "./navigation-links";

interface FooterLinkColumnProps {
  heading: string;
  links: NavLinkItem[];
}

export function FooterLinkColumn({ heading, links }: FooterLinkColumnProps) {
  return (
    <div className="lg:col-span-2">
      <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-gold">
        {heading}
      </h2>
      <ul className="mt-4 space-y-3 text-sm text-canvas/75">
        {links.map((link) => (
          <li key={link.href}>
            <Link href={link.href} className="transition-colors hover:text-canvas">
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
