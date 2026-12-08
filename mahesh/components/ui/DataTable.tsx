import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function DataTable({
  columns,
  rows,
  caption,
  className,
  headerTone = "navy",
}: {
  columns: string[];
  rows: ReactNode[][];
  caption?: string;
  className?: string;
  headerTone?: "navy" | "green";
}) {
  return (
    <div className={cn("overflow-x-auto rounded-xl border border-line bg-white shadow-sm", className)}>
      <table className="w-full min-w-[640px] border-collapse text-left text-sm">
        {caption && <caption className="sr-only">{caption}</caption>}
        <thead>
          <tr className={headerTone === "navy" ? "bg-navy text-white" : "bg-green text-white"}>
            {columns.map((col) => (
              <th
                key={col}
                scope="col"
                className="px-4 py-3.5 text-[12px] font-semibold uppercase tracking-wide whitespace-nowrap first:pl-5 last:pr-5"
              >
                {col}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-line">
          {rows.map((row, i) => (
            <tr key={i} className={cn("transition-colors hover:bg-blue-light/60", i % 2 === 1 && "bg-page/60")}>
              {row.map((cell, j) => (
                <td
                  key={j}
                  className={cn(
                    "px-4 py-3.5 align-top text-ink first:pl-5 last:pr-5",
                    j === 0 && "font-semibold text-navy",
                  )}
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
