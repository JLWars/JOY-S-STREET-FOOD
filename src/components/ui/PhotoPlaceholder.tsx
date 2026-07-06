import clsx from "clsx";
import { Camera } from "lucide-react";

type PhotoPlaceholderProps = {
  label: string;
  aspect?: "square" | "video" | "portrait";
  className?: string;
};

const ASPECT_MAP = {
  square: "aspect-square",
  video: "aspect-video",
  portrait: "aspect-[3/4]",
};

// TODO CLIENT: remplacer ce placeholder par un vrai <Image> next/image
// dès que les photos du restaurant (plats, devanture néon) sont disponibles.
export function PhotoPlaceholder({
  label,
  aspect = "square",
  className,
}: PhotoPlaceholderProps) {
  return (
    <div
      className={clsx(
        "relative grid place-items-center gap-2 overflow-hidden rounded-2xl border border-border-subtle bg-surface p-4 text-center",
        ASPECT_MAP[aspect],
        className
      )}
    >
      <Camera className="h-6 w-6 text-muted" aria-hidden />
      <span className="font-body text-xs text-muted">Photo à venir — {label}</span>
    </div>
  );
}
