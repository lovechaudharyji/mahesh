import { PackageOpen, Flame, Wind, Cog, PlugZap, Recycle, ArrowRight, Zap } from "lucide-react";
import { architecture } from "@/content/technology";
import { Reveal } from "@/components/ui/Reveal";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  PackageOpen,
  Flame,
  Wind,
  Cog,
  PlugZap,
  Recycle,
};

export function SystemArchitecture() {
  return (
    <div>
      <div className="relative">
        <div className="absolute top-[30px] right-6 left-6 hidden h-px bg-line xl:block" aria-hidden />
        <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 xl:gap-4">
          {architecture.components.map((comp, i) => {
            const Icon = iconMap[comp.icon] ?? Cog;
            return (
              <Reveal key={comp.no} delay={i * 70}>
                <li className="relative h-full rounded-xl border border-line bg-white p-5 shadow-sm">
                  <div className="relative z-10 mb-4 grid size-[60px] place-items-center rounded-xl bg-navy">
                    <Icon className="size-6 text-green-2" aria-hidden />
                  </div>
                  <span className="text-[11px] font-bold tracking-[0.22em] text-green">{comp.no}</span>
                  <h3 className="mt-1 text-[15px] font-bold text-navy">{comp.title}</h3>
                  <ul className="mt-3 space-y-1.5">
                    {comp.items.map((item) => (
                      <li key={item} className="flex items-center gap-2 text-[13px] text-muted">
                        <span className="size-1 rounded-full bg-green" aria-hidden />
                        {item}
                      </li>
                    ))}
                  </ul>
                </li>
              </Reveal>
            );
          })}
        </ol>
      </div>

      <div className="mt-8 flex items-center justify-center gap-3 rounded-xl border border-green/25 bg-green-light/50 px-5 py-4 text-center">
        <Zap className="size-5 text-green" aria-hidden />
        <p className="text-sm font-semibold text-navy">
          Primary application: <span className="text-green">{architecture.primaryApplication}</span> and downstream product pathways.
        </p>
      </div>

      <div className="mt-10">
        <h3 className="text-center text-[13px] font-semibold uppercase tracking-[0.18em] text-muted">
          Syngas Downstream Pathways
        </h3>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {architecture.pathways.map((pathway, i) => (
            <Reveal key={pathway.via} delay={i * 90}>
              <div className="h-full rounded-xl border border-line bg-white p-5 shadow-sm">
                <div className="flex items-center gap-2">
                  <span className="grid size-7 place-items-center rounded-md bg-green text-[11px] font-bold text-white">
                    {i + 1}
                  </span>
                  <h4 className="text-[14px] font-bold text-navy">Via {pathway.via}</h4>
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  {pathway.items.map((item) => (
                    <span
                      key={item}
                      className="inline-flex items-center gap-1.5 rounded-md border border-line bg-page px-2.5 py-1.5 text-[12px] font-medium text-ink"
                    >
                      <ArrowRight className="size-3 text-green" aria-hidden />
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}
