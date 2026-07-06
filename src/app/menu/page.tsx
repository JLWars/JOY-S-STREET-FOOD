import type { Metadata } from "next";
import { Phone } from "lucide-react";
import { menu } from "@/data/menu";
import { SITE } from "@/lib/constants";
import { MenuCategorySection } from "@/components/menu/MenuCategorySection";

export const metadata: Metadata = {
  title: "Menu — Joy's Street Food",
  description:
    "Pizzas, tacos, burgers, crousty et sandwichs — le menu de Joy's Street Food à Fréjus.",
};

const LAYOUTS: Record<string, "grid" | "carousel" | "list"> = {
  pizzas: "grid",
  tacos: "carousel",
  burgers: "grid",
  crousty: "list",
  sandwichs: "grid",
};

export default function MenuPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 pb-16 pt-10 sm:px-6 lg:px-8">
      <div className="rounded-2xl border border-border-neon bg-surface px-4 py-3 text-center">
        <p className="font-body text-sm text-cream">
          Menu indicatif — tarifs et compositions à confirmer. Appelez-nous au{" "}
          <a href={SITE.phoneHref} className="font-semibold text-orange">
            {SITE.phoneDisplay}
          </a>{" "}
          pour le menu du jour.
        </p>
      </div>

      <nav className="mt-6 flex flex-wrap justify-center gap-2 sm:gap-3">
        {menu.map((category) => (
          <a
            key={category.id}
            href={`#${category.id}`}
            className="min-h-[44px] rounded-full border border-border-subtle px-4 py-2 font-body text-sm font-semibold text-cream flex items-center hover:border-magenta hover:text-magenta-light"
          >
            {category.label}
          </a>
        ))}
      </nav>

      <div className="mt-4 divide-y divide-border-subtle">
        {menu.map((category, i) => (
          <MenuCategorySection
            key={category.id}
            category={category}
            layout={LAYOUTS[category.id]}
            tinted={i % 2 === 1}
          />
        ))}
      </div>

      <div className="mt-4 flex flex-col items-center gap-3 rounded-2xl border border-border-subtle bg-elevated px-4 py-8 text-center">
        <Phone className="h-8 w-8 text-orange" aria-hidden />
        <p className="font-display text-xl tracking-wide text-cream">
          Une envie précise ?
        </p>
        <a
          href={SITE.phoneHref}
          className="font-body text-lg font-semibold text-orange hover:underline"
        >
          {SITE.phoneDisplay}
        </a>
      </div>
    </div>
  );
}
