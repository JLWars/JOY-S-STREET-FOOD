import { SITE } from "@/lib/constants";

export function HoursTable() {
  return (
    <div className="rounded-2xl border border-border-subtle bg-surface p-6">
      <div className="flex items-center justify-between gap-3">
        <h3 className="font-display text-xl tracking-wide text-cream">
          Horaires
        </h3>
        <span className="rounded-full bg-elevated px-3 py-1 font-body text-[0.7rem] uppercase tracking-wide text-muted">
          À confirmer
        </span>
      </div>
      <ul className="mt-4 space-y-2">
        {SITE.hours.map((h) => (
          <li
            key={h.days}
            className="flex flex-col justify-between gap-1 border-b border-border-subtle pb-2 last:border-0 sm:flex-row sm:items-center"
          >
            <span className="font-body text-sm font-semibold text-cream">
              {h.days}
            </span>
            <span className="font-body text-sm text-muted">{h.ranges}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
