import { cn } from "@/lib/utils";

export function Logo({
  tone = "dark",
  className,
  showWordmark = true,
}: {
  tone?: "dark" | "light";
  className?: string;
  showWordmark?: boolean;
}) {
  const primary = tone === "light" ? "#FFFFFF" : "#102E4A";
  const mark = tone === "light" ? "#FFFFFF" : "#102E4A";

  return (
    <span className={cn("flex items-center gap-2.5", className)} aria-label="Positronics Innovation">
      <svg width="36" height="36" viewBox="0 0 40 40" fill="none" aria-hidden className="shrink-0">
        <path d="M20 2 35.5 11v18L20 38 4.5 29V11z" fill={mark} />
        <path d="M21.6 8.5 11.5 23h6.2l-1.6 8.8L28.5 17h-6.6z" fill="#24865A" />
        <path
          d="M20 2 35.5 11v18L20 38 4.5 29V11z"
          stroke={tone === "light" ? "rgba(255,255,255,0.25)" : "rgba(255,255,255,0.15)"}
          strokeWidth="1"
          fill="none"
        />
      </svg>
      {showWordmark && (
        <span className="leading-none">
          <span
            className="block text-[15px] font-extrabold tracking-tight"
            style={{ color: primary }}
          >
            POSITRONICS
          </span>
          <span className="mt-0.5 block text-[9.5px] font-semibold tracking-[0.3em] text-green">
            INNOVATION
          </span>
        </span>
      )}
    </span>
  );
}
