import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "outline" | "ghost" | "light" | "outlineLight";
type Size = "sm" | "md" | "lg";

const variants: Record<Variant, string> = {
  primary:
    "bg-green text-white shadow-sm hover:bg-green-2 hover:shadow-md active:translate-y-px",
  secondary:
    "bg-navy text-white shadow-sm hover:bg-navy-dark hover:shadow-md active:translate-y-px",
  outline:
    "border border-line bg-white text-navy hover:border-green hover:text-green",
  ghost: "text-navy hover:text-green",
  light: "bg-white text-navy hover:bg-green-light",
  outlineLight:
    "border border-white/35 text-white hover:border-white hover:bg-white/10",
};

const sizes: Record<Size, string> = {
  sm: "px-4 py-2 text-[13px]",
  md: "px-5 py-2.5 text-sm",
  lg: "px-7 py-3.5 text-[15px]",
};

type CommonProps = {
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  className?: string;
  icon?: ReactNode;
};

const base =
  "group inline-flex items-center justify-center gap-2 rounded-md font-semibold tracking-tight transition-all duration-200 whitespace-nowrap disabled:opacity-60 disabled:pointer-events-none";

export function Button({
  href,
  children,
  variant = "primary",
  size = "md",
  className,
  icon,
  ...rest
}: CommonProps &
  (
    | ({ href: string } & React.AnchorHTMLAttributes<HTMLAnchorElement>)
    | ({ href?: undefined } & React.ButtonHTMLAttributes<HTMLButtonElement>)
  )) {
  const classes = cn(base, variants[variant], sizes[size], className);

  if (href) {
    const external = href.startsWith("http") || href.startsWith("mailto:") || href.startsWith("tel:");
    if (external) {
      return (
        <a href={href} className={classes} {...(rest as React.AnchorHTMLAttributes<HTMLAnchorElement>)}>
          {children}
          {icon}
        </a>
      );
    }
    return (
      <Link href={href} className={classes} {...(rest as React.AnchorHTMLAttributes<HTMLAnchorElement>)}>
        {children}
        {icon}
      </Link>
    );
  }

  return (
    <button className={classes} {...(rest as React.ButtonHTMLAttributes<HTMLButtonElement>)}>
      {children}
      {icon}
    </button>
  );
}
