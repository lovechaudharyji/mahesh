import Link from "next/link";
import { Img } from "@/components/ui/Img";

const steps = [
  {
    number: "01",
    title: "Waste Conversion",
    description:
      "Diverse and difficult waste streams are converted through ultra-high-temperature plasma processing.",
    icon: "recycle",
  },
  {
    number: "02",
    title: "Syngas Generation",
    description:
      "The process yields a hydrogen (H₂) and carbon-monoxide (CO) rich intermediate gas.",
    icon: "wind",
  },
  {
    number: "03",
    title: "Energy Recovery",
    description:
      "Clean syngas is used for power generation, with electricity generation as the primary application.",
    icon: "energy",
  },
  {
    number: "04",
    title: "Downstream Product Pathways",
    description:
      "Depending on the plant configuration, syngas can be routed towards hydrogen, synthetic fuels and chemicals.",
    icon: "pathway",
  },
];

function Icon({ type }: { type: string }) {
  const props = {
    className: "h-7 w-7",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };

  return (
    <svg {...props}>
      {type === "recycle" && (
        <>
          <path d="m7 7 3-4 2 4" />
          <path d="M10 3h3l2 4" />
          <path d="m17 9 4 2-3 3" />
          <path d="m21 11-2 4h-4" />
          <path d="m7 16-4 1 1-5" />
          <path d="m3 17 2-4 3-1" />
        </>
      )}

      {type === "wind" && (
        <>
          <path d="M3 8h12a3 3 0 1 0-3-3" />
          <path d="M3 12h16a2 2 0 1 1-2 2" />
          <path d="M3 16h9a3 3 0 1 1-3 3" />
        </>
      )}

      {type === "energy" && <path d="m13 2-9 12h7l-1 8 10-13h-7l1-7Z" />}

      {type === "pathway" && (
        <>
          <circle cx="12" cy="5" r="2.5" />
          <circle cx="5" cy="19" r="2.5" />
          <circle cx="19" cy="19" r="2.5" />
          <path d="M12 7.5v4L5 16.5M12 11.5l7 5" />
        </>
      )}
    </svg>
  );
}

export function PpesSection() {
  return (
    <section
      id="ppes"
      className="relative isolate scroll-mt-28 overflow-hidden bg-page py-12 sm:py-16 lg:py-20"
    >
      {/* Background decorations */}
      <div className="absolute -left-40 -top-48 -z-10 h-[500px] w-[500px] rounded-full bg-[#DDF0E7]/70 blur-3xl" />
      <div className="absolute -bottom-52 -right-32 -z-10 h-[500px] w-[500px] rounded-full bg-[#E8F3ED] blur-3xl" />

      <div className="relative px-5 sm:px-24 lg:px-28">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
          {/* LEFT CONTENT */}
          <div className="relative z-10 lg:col-span-5">
            {/* Section label */}
            <div className="mb-4 flex items-center gap-3">
              <span className="h-[2px] w-8 bg-[#24865A]" />
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#24865A] sm:text-xs">
                Plasma Energy System (PPES)
              </span>
            </div>

            {/* Heading */}
            <h2 className="text-3xl font-bold leading-[1.08] tracking-[-0.045em] text-[#102E4A] sm:text-4xl lg:text-[44px]">
              An Integrated
              <span className="block text-[#24865A]">Waste-to-Value</span>
              System<span className="text-[#24865A]">.</span>
            </h2>

            {/* Description */}
            <p className="mt-4 max-w-[560px] text-[14.5px] leading-relaxed text-[#718096] sm:text-[15px]">
              The Positronics Plasma Energy System (PPES) is designed around waste conversion, syngas
              generation, energy recovery and downstream product pathways.
            </p>

            {/* Supporting description */}
            <div className="mt-4 border-l-[3px] border-[#24865A] pl-5">
              <p className="text-[13px] leading-relaxed text-[#718096] sm:text-[13.5px]">
                Waste conversion, syngas generation, energy recovery and downstream product pathways
                are designed as one connected system. Depending on the plant configuration, syngas can
                be routed towards energy, hydrogen and a range of downstream products.
              </p>
            </div>

            {/* CTA */}
            <div className="mt-6">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-3 rounded-full bg-[#24865A] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-[#24865A]/20 transition-all duration-300 hover:-translate-y-1 hover:bg-[#1B704B] hover:shadow-xl"
              >
                Discover Our Solution
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  className="h-4 w-4 transition-transform group-hover:translate-x-1"
                >
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </Link>
            </div>
          </div>

          {/* RIGHT CONTENT */}
          <div className="relative lg:col-span-7">
            {/* Industrial image */}
            <div className="relative mx-auto mb-10 h-[250px] w-[250px] sm:h-[330px] sm:w-[330px] lg:absolute lg:left-[-5px] lg:top-1/2 lg:z-0 lg:mb-0 lg:h-[330px] lg:w-[330px] lg:-translate-y-1/2 xl:h-[360px] xl:w-[360px]">
              {/* Outer circles */}
              <div className="absolute -inset-4 rounded-full border-[6px] border-[#D9EEE5]" />
              <div className="absolute -inset-5 rounded-full border-t-[8px] border-[#24865A]" />

              {/* Facility photo */}
              <div className="relative h-full w-full overflow-hidden rounded-full border-[8px] border-white shadow-2xl shadow-[#102E4A]/15">
                <Img
                  src="/images/technology/tt.png"
                  alt="Plasma gasification reactor with an active plasma torch"
                />
              </div>

              {/* Recycling badge */}
              <div className="absolute -bottom-4 right-0 flex h-20 w-20 items-center justify-center rounded-full border-4 border-white bg-[#E8F3ED] text-[#24865A] shadow-xl sm:h-24 sm:w-24">
                <Icon type="recycle" />
              </div>
            </div>

            {/* Process cards */}
            <div className="relative z-10 space-y-3 lg:ml-[180px] xl:ml-[200px]">
              {steps.map((step) => (
                <div
                  key={step.number}
                  className="group flex items-center gap-3.5 rounded-2xl border border-[#DFE7E9] bg-white/95 p-3.5 shadow-[0_8px_30px_rgba(16,46,74,0.045)] backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#24865A]/40 hover:shadow-[0_12px_35px_rgba(36,134,90,0.12)] sm:gap-4 sm:p-4"
                >
                  {/* Icon circle */}
                  <div className="flex h-[54px] w-[54px] shrink-0 items-center justify-center rounded-full bg-[#E8F3ED] text-[#24865A] transition-all duration-300 group-hover:bg-[#24865A] group-hover:text-white sm:h-[64px] sm:w-[64px]">
                    <Icon type={step.icon} />
                  </div>

                  {/* Vertical divider */}
                  <div className="h-11 w-px shrink-0 bg-[#24865A]/40" />

                  {/* Card content */}
                  <div className="min-w-0">
                    <h3 className="text-[15px] font-bold tracking-tight text-[#102E4A] sm:text-base">
                      {step.title}
                    </h3>
                    <p className="mt-1 text-[12px] leading-5 text-[#718096] sm:text-[13px]">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
