import type { LucideIcon } from "lucide-react";

type BadgeProps = {
  icon: LucideIcon;
  label: string;
};

export function Badge({ icon: Icon, label }: BadgeProps) {
  return (
    <div
      className={
        "flex flex-col items-center gap-2 rounded-2xl border border-border-subtle bg-surface " +
        "px-3 py-4 text-center transition-all duration-200 hover:border-magenta hover:shadow-glow-magenta-sm " +
        "sm:flex-row sm:justify-start sm:gap-3 sm:px-4 sm:py-3"
      }
    >
      <Icon className="h-6 w-6 shrink-0 text-magenta-light" aria-hidden />
      <span className="font-body text-[0.8125rem] font-semibold uppercase tracking-wide text-cream">
        {label}
      </span>
    </div>
  );
}
