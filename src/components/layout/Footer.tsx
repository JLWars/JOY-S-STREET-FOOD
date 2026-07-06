import Link from "next/link";
import { MapPin, Phone } from "lucide-react";
import { NAV_LINKS, SITE } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="relative border-t border-border-subtle bg-elevated pt-10">
      <div
        aria-hidden
        className="diagonal-top absolute -top-3 left-0 h-3 w-full bg-elevated"
      />
      <div className="mx-auto grid max-w-6xl gap-8 px-4 pb-10 sm:px-6 md:grid-cols-3 lg:px-8">
        <div>
          <p className="font-display text-lg tracking-wide text-cream">
            JOY&apos;S STREET FOOD
          </p>
          <p className="mt-2 font-body text-sm text-muted">
            Pizzas, tacos, burgers, crousty &amp; sandwichs préparés minute, à
            Fréjus.
          </p>
        </div>

        <div>
          <p className="font-body text-xs font-semibold uppercase tracking-wide text-muted">
            Coordonnées
          </p>
          <a
            href={SITE.mapsDirectionsHref}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 flex items-start gap-2 font-body text-sm text-cream hover:text-magenta-light"
          >
            <MapPin className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
            {SITE.address}
          </a>
          <a
            href={SITE.phoneHref}
            className="mt-2 flex items-center gap-2 font-body text-sm text-cream hover:text-orange"
          >
            <Phone className="h-4 w-4 shrink-0" aria-hidden />
            {SITE.phoneDisplay}
          </a>
        </div>

        <div>
          <p className="font-body text-xs font-semibold uppercase tracking-wide text-muted">
            Horaires
          </p>
          <ul className="mt-3 space-y-1">
            {SITE.hours.map((h) => (
              <li key={h.days} className="font-body text-sm text-cream">
                <span className="text-muted">{h.days} : </span>
                {h.ranges}
              </li>
            ))}
          </ul>
          <nav className="mt-4 flex gap-4">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="font-body text-sm text-muted hover:text-cream"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>

      <div className="border-t border-border-subtle px-4 py-4 text-center sm:px-6 lg:px-8">
        <p className="font-body text-xs text-muted">
          © {new Date().getFullYear()} Joy&apos;s Street Food — Site réalisé
          par SITEO
        </p>
      </div>
    </footer>
  );
}
