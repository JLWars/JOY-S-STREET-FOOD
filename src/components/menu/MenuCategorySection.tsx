import type { MenuCategory } from "@/data/menu";
import { Section } from "@/components/ui/Section";
import { MenuItemCard } from "@/components/menu/MenuItemCard";

type Layout = "grid" | "carousel" | "list";

export function MenuCategorySection({
  category,
  layout = "grid",
  tinted = false,
}: {
  category: MenuCategory;
  layout?: Layout;
  tinted?: boolean;
}) {
  return (
    <Section
      className={
        "py-10 sm:py-12" + (tinted ? " bg-elevated/60 rounded-3xl px-4 sm:px-6" : "")
      }
    >
      <div className="mx-auto max-w-5xl">
        <div id={category.id} className="mb-6 scroll-mt-24">
          <h2 className="font-display text-2xl tracking-wide text-cream sm:text-3xl">
            {category.label}
          </h2>
          <p className="mt-1 font-body text-sm text-muted">
            {category.tagline}
          </p>
        </div>

        {layout === "carousel" && (
          <div className="flex gap-4 overflow-x-auto pb-2 snap-x snap-mandatory sm:grid sm:grid-cols-2 sm:overflow-visible">
            {category.items.map((item) => (
              <div key={item.name} className="snap-start shrink-0 w-[80%] sm:w-auto">
                <MenuItemCard item={item} />
              </div>
            ))}
          </div>
        )}

        {layout === "grid" && (
          <div className="grid gap-4 sm:grid-cols-2">
            {category.items.map((item) => (
              <MenuItemCard key={item.name} item={item} />
            ))}
          </div>
        )}

        {layout === "list" && (
          <div className="flex flex-col gap-3">
            {category.items.map((item) => (
              <MenuItemCard key={item.name} item={item} />
            ))}
          </div>
        )}
      </div>
    </Section>
  );
}
