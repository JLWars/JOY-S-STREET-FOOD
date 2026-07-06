import { Leaf, Repeat, Zap } from "lucide-react";
import { Section } from "@/components/ui/Section";

const REASONS = [
  {
    icon: Zap,
    title: "Rapide",
    text: "Préparation minute, pensée pour les envies pressées entre midi et deux ou en soirée.",
    iconSize: "h-10 w-10",
    rotate: "-rotate-3",
    initialX: -24,
  },
  {
    icon: Leaf,
    title: "Frais",
    text: "Produits frais travaillés sur place, pas de surgelé qui traîne.",
    iconSize: "h-14 w-14",
    rotate: "rotate-2",
    initialX: 0,
  },
  {
    icon: Repeat,
    title: "3 façons de commander",
    text: "Sur place, à emporter ou en livraison — vous choisissez ce qui vous arrange.",
    iconSize: "h-10 w-10",
    rotate: "-rotate-1",
    initialX: 24,
  },
];

export function WhyUs() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <Section className="mb-10 text-center">
        <p className="font-body text-xs font-semibold uppercase tracking-[0.2em] text-magenta-light">
          Pourquoi Joy&apos;s
        </p>
        <h2 className="mt-2 font-display text-[1.875rem] tracking-wide text-cream sm:text-[2.5rem] lg:text-[3rem]">
          On ne fait pas les choses à moitié
        </h2>
      </Section>

      <div className="grid gap-8 sm:grid-cols-3 sm:items-start">
        {REASONS.map((reason, i) => (
          <Section
            key={reason.title}
            delay={i * 0.1}
            initialX={reason.initialX}
            initialY={0}
            className={i === 1 ? "sm:mt-8" : undefined}
          >
            <reason.icon
              className={`${reason.iconSize} ${reason.rotate} text-orange`}
              aria-hidden
            />
            <h3 className="mt-4 font-display text-xl tracking-wide text-cream">
              {reason.title}
            </h3>
            <p className="mt-2 font-body text-sm text-muted">{reason.text}</p>
          </Section>
        ))}
      </div>
    </div>
  );
}
