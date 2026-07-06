import type { MenuItem } from "@/data/menu";

export function MenuItemCard({ item }: { item: MenuItem }) {
  return (
    <div className="flex min-w-[220px] items-start justify-between gap-4 rounded-2xl border border-border-subtle bg-surface p-4 transition-all duration-200 hover:border-magenta hover:scale-[1.02]">
      <div>
        <h3 className="font-body text-base font-bold text-cream">
          {item.name}
        </h3>
        <p className="mt-1 font-body text-sm text-muted">
          {item.description}
        </p>
      </div>
      <div className="shrink-0 text-right">
        <p className="font-display text-lg tracking-wide text-orange sm:text-xl">
          {item.price}
        </p>
        <p className="font-body text-[0.65rem] uppercase tracking-wide text-muted">
          indicatif
        </p>
      </div>
    </div>
  );
}
