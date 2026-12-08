import { performanceMetrics } from "@/content/performance";
import { cn } from "@/lib/utils";

export function PowerComparisonChart({ className }: { className?: string }) {
  const max = Math.max(...performanceMetrics.rows.map((r) => r.total));

  return (
    <div className={cn("rounded-xl border border-line bg-white p-5 shadow-sm sm:p-7", className)}>
      <div className="mb-5 flex flex-wrap items-center gap-5 text-[12px] font-medium text-muted">
        <span className="inline-flex items-center gap-2">
          <span className="size-3 rounded-sm bg-navy" /> Total Power Generated
        </span>
        <span className="inline-flex items-center gap-2">
          <span className="size-3 rounded-sm bg-green" /> Net Power Available for Grid Feed
        </span>
      </div>

      <div className="space-y-5">
        {performanceMetrics.rows.map((row) => (
          <div key={row.feedstock}>
            <div className="mb-2 flex items-baseline justify-between gap-4">
              <span className="text-sm font-semibold text-navy">{row.feedstock}</span>
              <span className="text-[12px] text-muted">
                Net{" "}
                <span className="font-semibold text-green">{row.net.toLocaleString("en-IN")}</span> / Total{" "}
                <span className="font-semibold text-navy">{row.total.toLocaleString("en-IN")}</span>
              </span>
            </div>
            <div className="space-y-1.5">
              <div className="h-2.5 w-full overflow-hidden rounded-full bg-page" title={`Total ${row.total}`}>
                <div className="h-full rounded-full bg-navy" style={{ width: `${(row.total / max) * 100}%` }} />
              </div>
              <div className="h-2.5 w-full overflow-hidden rounded-full bg-page" title={`Net ${row.net}`}>
                <div className="h-full rounded-full bg-green" style={{ width: `${(row.net / max) * 100}%` }} />
              </div>
            </div>
          </div>
        ))}
      </div>

      <p className="mt-6 border-t border-line pt-4 text-[12px] leading-relaxed text-muted">
        {performanceMetrics.powerUnitNote}
      </p>
    </div>
  );
}
