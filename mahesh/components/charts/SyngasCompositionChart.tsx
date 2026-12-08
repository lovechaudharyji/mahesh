import { syngasComposition } from "@/content/performance";
import { cn } from "@/lib/utils";

export function SyngasCompositionChart({ className }: { className?: string }) {
  const maxGas = Math.max(...syngasComposition.rows.map((r) => r.gas));

  return (
    <div className={cn("rounded-xl border border-line bg-white p-5 shadow-sm sm:p-7", className)}>
      <div className="mb-5 flex flex-wrap items-center gap-5 text-[12px] font-medium text-muted">
        <span className="inline-flex items-center gap-2">
          <span className="size-3 rounded-sm bg-green" /> H₂
        </span>
        <span className="inline-flex items-center gap-2">
          <span className="size-3 rounded-sm bg-navy" /> CO
        </span>
      </div>

      <div className="space-y-5">
        {syngasComposition.rows.map((row) => (
          <div key={row.feedstock}>
            <div className="mb-2 flex items-baseline justify-between gap-4">
              <span className="text-sm font-semibold text-navy">{row.feedstock}</span>
              <span className="text-[12px] text-muted">
                Gas <span className="font-semibold text-navy">{row.gas}</span> Nm³/hr · {row.water}
              </span>
            </div>
            <div className="flex items-center gap-3">
              <div
                className="flex h-6 w-full max-w-md overflow-hidden rounded-md"
                style={{ minWidth: "8rem" }}
                role="img"
                aria-label={`${row.feedstock}: H2 ${row.h2} percent, CO ${row.co} percent`}
              >
                <div
                  className="grid place-items-center bg-green text-[10px] font-semibold text-white"
                  style={{ width: `${row.h2}%` }}
                  title={`H₂ ${row.h2}%`}
                >
                  {row.h2}%
                </div>
                <div
                  className="grid place-items-center bg-navy text-[10px] font-semibold text-white"
                  style={{ width: `${row.co}%` }}
                  title={`CO ${row.co}%`}
                >
                  {row.co}%
                </div>
              </div>
              <div className="hidden h-2 flex-1 overflow-hidden rounded-full bg-page sm:block" title={`Gas ${row.gas} Nm³/hr`}>
                <div className="h-full rounded-full bg-green-2/40" style={{ width: `${(row.gas / maxGas) * 100}%` }} />
              </div>
            </div>
          </div>
        ))}
      </div>

      <p className="mt-6 border-t border-line pt-4 text-[12px] leading-relaxed text-muted">
        Composition figures are preserved exactly as presented. Actual output depends on feedstock analysis.
      </p>
    </div>
  );
}
