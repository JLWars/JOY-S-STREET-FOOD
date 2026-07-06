import clsx from "clsx";

type GlowBlobProps = {
  color?: "magenta" | "orange";
  className?: string;
};

const COLOR_MAP = {
  magenta: "rgba(200,55,171,0.35)",
  orange: "rgba(255,77,46,0.3)",
};

export function GlowBlob({ color = "magenta", className }: GlowBlobProps) {
  return (
    <div
      aria-hidden
      className={clsx(
        "pointer-events-none absolute rounded-full blur-[60px]",
        className
      )}
      style={{
        background: `radial-gradient(circle, ${COLOR_MAP[color]}, transparent 70%)`,
      }}
    />
  );
}
