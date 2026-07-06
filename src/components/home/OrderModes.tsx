import { Bike, ShoppingBag, Utensils } from "lucide-react";
import { ORDER_MODES } from "@/lib/constants";
import { Badge } from "@/components/ui/Badge";

const ICONS = {
  "sur-place": Utensils,
  "a-emporter": ShoppingBag,
  livraison: Bike,
} as const;

export function OrderModes() {
  return (
    <div className="grid grid-cols-3 gap-2 sm:gap-3">
      {ORDER_MODES.map((mode) => (
        <Badge key={mode.id} icon={ICONS[mode.id]} label={mode.label} />
      ))}
    </div>
  );
}
