import { Inbox, Flame, Filter, Zap, Recycle, ArrowDown } from "lucide-react";
import { processSteps } from "@/content/technology";
import { Reveal } from "@/components/ui/Reveal";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Inbox,
  Flame,
  Filter,
  Zap,
  Recycle,
};

export function ProcessFlow() {
  return (
    <div className="relative">
      <div className="absolute top-[26px] right-4 left-4 hidden h-px bg-line lg:block" aria-hidden />
      <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5 lg:gap-5">
        {processSteps.map((step, i) => {
          const Icon = iconMap[step.icon] ?? Inbox;
          return (
            <Reveal key={step.step} delay={i * 80}>
              <li className="relative h-full">
                <div className="relative z-10 grid size-[52px] place-items-center rounded-full border border-line bg-white shadow-sm">
                  <Icon className="size-5 text-green" aria-hidden />
                </div>
                <div className="mt-4 rounded-xl border border-line bg-white p-5 shadow-sm transition-shadow hover:shadow-md">
                  <span className="text-[12px] font-bold tracking-[0.2em] text-green">STEP {step.step}</span>
                  <h3 className="mt-2 text-[16px] font-bold text-navy">{step.title}</h3>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-muted">{step.text}</p>
                </div>
              </li>
            </Reveal>
          );
        })}
      </ol>
      <div className="mt-6 flex justify-center lg:hidden">
        <ArrowDown className="size-5 text-line" aria-hidden />
      </div>
    </div>
  );
}

export function ArchitectureFlow() {
  return null;
}
