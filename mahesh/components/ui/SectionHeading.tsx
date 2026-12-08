import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  tone = "dark",
  className,
}: {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  tone?: "dark" | "light";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "max-w-3xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      {eyebrow && (
        <div
          className={cn(
            "mb-3 inline-flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.18em]",
            tone === "light" ? "text-green-2" : "text-green",
          )}
        >
          <span className={cn("h-px w-6", tone === "light" ? "bg-green-2/60" : "bg-green/60")} />
          {eyebrow}
        </div>
      )}
      <h2
        className={cn(
          "text-3xl leading-[1.12] font-bold sm:text-4xl lg:text-[2.6rem]",
          tone === "light" ? "text-white" : "text-navy",
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            "mt-4 text-[15px] leading-relaxed sm:text-base",
            tone === "light" ? "text-white/70" : "text-muted",
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}

export function Eyebrow({
  children,
  tone = "dark",
  className,
}: {
  children: ReactNode;
  tone?: "dark" | "light";
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em]",
        tone === "light"
          ? "border-white/20 bg-white/5 text-white/80"
          : "border-line bg-white text-green",
        className,
      )}
    >
      {children}
    </span>
  );
}
