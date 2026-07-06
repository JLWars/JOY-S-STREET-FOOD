import Link from "next/link";
import type { ReactNode } from "react";
import clsx from "clsx";

type ButtonProps = {
  href: string;
  children: ReactNode;
  icon?: ReactNode;
  variant?: "primary" | "secondary";
  className?: string;
};

const isInternal = (href: string) => href.startsWith("/");

export function Button({
  href,
  children,
  icon,
  variant = "primary",
  className,
}: ButtonProps) {
  const classes = clsx(
    "inline-flex items-center justify-center gap-2 rounded-full px-6 py-4 min-h-[44px]",
    "font-display uppercase tracking-wide text-base transition-transform duration-200",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-base",
    "hover:scale-[1.03] active:scale-[0.98]",
    variant === "primary" &&
      "bg-orange text-base shadow-glow-orange-sm hover:shadow-glow-orange focus-visible:ring-orange",
    variant === "secondary" &&
      "border-2 border-magenta text-cream bg-transparent hover:bg-magenta/10 hover:shadow-glow-magenta-sm focus-visible:ring-magenta",
    className
  );

  if (isInternal(href)) {
    return (
      <Link href={href} className={classes}>
        {icon}
        {children}
      </Link>
    );
  }

  return (
    <a href={href} className={classes}>
      {icon}
      {children}
    </a>
  );
}
