import { cn } from "@/lib/utils";

export function Logo({
  tone = "dark",
  className,
}: {
  tone?: "dark" | "light";
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center",
        tone === "light" && "rounded-xl bg-white px-2.5 py-2",
        className,
      )}
      aria-label="Positronics Innovation"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/logo.png"
        alt="Positronics Innovation"
        decoding="async"
        className="h-12 w-auto object-contain sm:h-14"
      />
    </span>
  );
}
