import { Bike, ShoppingBag, Utensils } from "lucide-react";
import { ORDER_MODES } from "@/lib/constants";

const ICONS = {
  "sur-place": Utensils,
  "a-emporter": ShoppingBag,
  livraison: Bike,
} as const;

export function OrderModesDetail() {
  return (
    <div className="grid gap-4 sm:grid-cols-3">
      {ORDER_MODES.map((mode, i) => {
        const Icon = ICONS[mode.id];
        return (
          <div
            key={mode.id}
            className={`rounded-2xl border border-border-subtle p-5 ${
              i % 2 === 0 ? "bg-surface" : "bg-elevated"
            }`}
          >
            <Icon className="h-8 w-8 text-orange" aria-hidden />
            <h3 className="mt-3 font-display text-lg tracking-wide text-cream">
              {mode.label}
            </h3>
            <p className="mt-2 font-body text-sm text-muted">
              {mode.description}
            </p>
          </div>
        );
      })}
    </div>
  );
}
