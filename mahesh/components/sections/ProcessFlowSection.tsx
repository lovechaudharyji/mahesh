import { processSteps } from "@/content/technology";
import { Reveal } from "@/components/ui/Reveal";

function ProcessIcon({ type }: { type: string }) {
  const common = {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    className: "h-6 w-6 lg:h-7 lg:w-7",
  };

  switch (type) {
    case "Inbox":
      return (
        <svg {...common}>
          <path d="M3 12.5 5.5 6h13l2.5 6.5" />
          <path d="M3 12.5h5l2 3h4l2-3h5" />
          <path d="M3 12.5V19h18v-6.5" />
        </svg>
      );

    case "Flame":
      return (
        <svg {...common}>
          <path d="M12 22c4.4 0 7-3.2 7-7 0-3.2-2-5.5-4.5-8.5.2 3-1 4.2-2.2 4.8C12.5 7.2 10.7 4.5 8.5 3 9 7 6 10 5 13.5 3.7 18 7 22 12 22Z" />
          <path d="M12 18c1.6 0 2.5-1.1 2.5-2.5 0-1.1-.8-2.1-1.7-3.1-.2 1.2-1 1.8-1.7 2.1-.9 1.2-.5 3.5.9 3.5Z" />
        </svg>
      );

    case "Filter":
      return (
        <svg {...common}>
          <path d="M3 4h18l-7 8v7l-4 2v-9L3 4Z" />
        </svg>
      );

    case "Zap":
      return (
        <svg {...common}>
          <path d="m13 2-9 12h7l-1 8 10-13h-7l1-7Z" />
        </svg>
      );

    case "Recycle":
      return (
        <svg {...common}>
          <path d="m7 7 3-4 2 4" />
          <path d="M10 3h3l2 4" />
          <path d="m17 9 4 2-3 3" />
          <path d="m21 11-2 4h-4" />
          <path d="m7 16-4 1 1-5" />
          <path d="m3 17 2-4 3-1" />
        </svg>
      );

    default:
      return null;
  }
}

export function ProcessFlowSection() {
  return (
    <section
      id="process-flow"
      className="relative isolate scroll-mt-28 overflow-hidden bg-white py-10 sm:py-12 lg:py-14"
    >
      {/* Background decorations */}
      <div className="pointer-events-none absolute -right-32 -top-64 -z-10 h-[440px] w-[440px] rounded-full bg-[#DDF0E7] opacity-70" />
      <div className="pointer-events-none absolute -right-20 -top-48 -z-10 h-[360px] w-[360px] rounded-full border-[44px] border-green-light opacity-80" />

      {/* Dot pattern */}
      <div className="pointer-events-none absolute right-16 top-12 -z-10 hidden grid-cols-8 gap-5 opacity-60 sm:grid">
        {Array.from({ length: 64 }).map((_, i) => (
          <span key={i} className="h-1 w-1 rounded-full bg-green-2" />
        ))}
      </div>

      <div className="relative px-5 sm:px-24 lg:px-28">
        {/* Header */}
        <div className="mx-auto max-w-[720px] text-center">
          <div className="mb-3.5 flex items-center justify-center gap-3">
            <span className="h-[2px] w-8 bg-green" />
            <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-green sm:text-xs">
              Process Flow
            </span>
          </div>

          <h2 className="text-2xl font-bold leading-[1.12] tracking-[-0.045em] text-navy sm:text-3xl lg:text-[36px]">
            From Waste Intake to
            <span className="block">
              Resource Recovery<span className="text-green">.</span>
            </span>
          </h2>

          <p className="mx-auto mt-3.5 max-w-[680px] text-[14px] leading-7 text-muted sm:text-[15px]">
            A five-stage process timeline — feed intake, plasma decomposition, gas purification,
            energy generation and inert by-product recovery.
          </p>
        </div>

        {/* Process timeline */}
        <div className="relative mt-10 lg:mt-12">
          {/* Desktop connecting line */}
          <div className="absolute left-[10%] right-[10%] top-[28px] hidden h-[2px] bg-line lg:block">
            <div className="h-full w-full origin-left bg-gradient-to-r from-green via-green-2 to-green" />
          </div>

          {/* Mobile connecting line */}
          <div className="absolute bottom-14 left-6 top-7 w-[2px] bg-line lg:hidden" />

          {/* Step cards */}
          <div className="relative grid gap-8 sm:grid-cols-2 lg:grid-cols-5 lg:gap-4">
            {processSteps.map((step, i) => (
              <Reveal key={step.step} delay={i * 80}>
                <div className="group relative flex flex-col items-start lg:items-stretch">
                  {/* Icon */}
                  <div className="relative z-10 mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-line bg-white text-green shadow-sm transition-all duration-300 group-hover:border-green group-hover:bg-green group-hover:text-white group-hover:shadow-lg group-hover:shadow-green/20 lg:mx-auto lg:h-14 lg:w-14">
                    <ProcessIcon type={step.icon} />
                  </div>

                  {/* Card */}
                  <div className="relative min-h-[158px] w-full overflow-hidden rounded-2xl border border-line bg-white p-4 shadow-[0_4px_15px_rgba(16,46,74,0.05)] transition-all duration-300 group-hover:-translate-y-2 group-hover:border-green/40 group-hover:shadow-[0_15px_35px_rgba(16,46,74,0.10)]">
                    {/* Step number */}
                    <div className="mb-3.5 flex items-center justify-between">
                      <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-green">
                        Step {step.step}
                      </span>
                      <span className="text-xl font-bold text-green-light transition-colors group-hover:text-green/20">
                        {step.step}
                      </span>
                    </div>

                    {/* Title */}
                    <h3 className="text-[15.5px] font-bold leading-snug tracking-tight text-navy">
                      {step.title}
                    </h3>

                    {/* Description */}
                    <p className="mt-2 text-[12.5px] leading-5 text-muted">{step.text}</p>

                    {/* Bottom green decoration */}
                    <div className="pointer-events-none absolute -bottom-9 -left-4 h-14 w-40 -rotate-6 rounded-[50%] bg-green-light transition-colors duration-300 group-hover:bg-[#D4EDE0]" />
                    <div className="pointer-events-none absolute -bottom-12 -left-5 h-12 w-32 -rotate-6 rounded-[50%] bg-green-2/20" />
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom industrial decoration */}
      <div className="pointer-events-none absolute -bottom-10 left-0 -z-10 h-40 w-full">
        <div className="absolute bottom-0 h-24 w-full rounded-t-[50%] bg-gradient-to-r from-green-2/30 via-green-light to-green/20" />
        <div className="absolute -bottom-10 -left-10 h-28 w-[110%] -rotate-2 rounded-t-[50%] bg-gradient-to-r from-green via-green-2 to-green-light" />
      </div>
    </section>
  );
}
