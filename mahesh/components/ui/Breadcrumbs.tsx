import Link from "next/link";
import { ChevronRight } from "lucide-react";

export function Breadcrumbs({
  items,
  tone = "dark",
}: {
  items: { label: string; href?: string }[];
  tone?: "dark" | "light";
}) {
  return (
    <nav aria-label="Breadcrumb" className="text-[13px]">
      <ol className="flex flex-wrap items-center gap-1.5">
        {items.map((item, i) => (
          <li key={item.label} className="flex items-center gap-1.5">
            {item.href ? (
              <Link
                href={item.href}
                className={tone === "light" ? "text-white/60 transition-colors hover:text-white" : "text-muted transition-colors hover:text-green"}
              >
                {item.label}
              </Link>
            ) : (
              <span className={tone === "light" ? "text-white/90" : "text-navy"} aria-current="page">
                {item.label}
              </span>
            )}
            {i < items.length - 1 && (
              <ChevronRight
                className={tone === "light" ? "size-3.5 text-white/40" : "size-3.5 text-muted/60"}
                aria-hidden
              />
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
