import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { menu } from "@/data/menu";
import { Section } from "@/components/ui/Section";
import { PhotoPlaceholder } from "@/components/ui/PhotoPlaceholder";

export function MenuPreview() {
  const [featured, ...rest] = menu;

  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <Section className="mb-10 text-center sm:text-left">
        <p className="font-body text-xs font-semibold uppercase tracking-[0.2em] text-orange">
          Notre offre
        </p>
        <h2 className="mt-2 font-display text-[1.875rem] tracking-wide text-cream sm:text-[2.5rem] lg:text-[3rem]">
          Un peu de tout, toujours frais
        </h2>
      </Section>

      <div className="grid gap-4 md:grid-cols-3">
        <Section
          delay={0.05}
          className="group rounded-2xl border border-border-subtle bg-surface p-5 transition-colors hover:border-magenta md:col-span-2 md:row-span-2 md:p-6"
        >
          <Link href="/menu" className="flex h-full flex-col">
            <PhotoPlaceholder
              label={`plat ${featured.label.toLowerCase()}`}
              aspect="video"
              className="mb-4"
            />
            <h3 className="font-display text-2xl tracking-wide text-cream sm:text-3xl">
              {featured.label}
            </h3>
            <p className="mt-2 font-body text-sm text-muted">
              {featured.tagline}
            </p>
            <span className="mt-4 inline-flex items-center gap-1 font-body text-sm font-semibold text-orange">
              Voir le menu <ArrowRight className="h-4 w-4" aria-hidden />
            </span>
          </Link>
        </Section>

        {rest.map((category, i) => (
          <Section
            key={category.id}
            delay={0.1 + i * 0.05}
            className="rounded-2xl border border-border-subtle bg-surface p-4 transition-colors hover:border-magenta"
          >
            <Link href="/menu" className="flex items-center gap-4">
              <PhotoPlaceholder
                label={category.label.toLowerCase()}
                aspect="square"
                className="h-20 w-20 shrink-0 p-2"
              />
              <div>
                <h3 className="font-display text-lg tracking-wide text-cream">
                  {category.label}
                </h3>
                <p className="mt-1 font-body text-xs text-muted">
                  {category.tagline}
                </p>
              </div>
            </Link>
          </Section>
        ))}
      </div>
    </div>
  );
}
