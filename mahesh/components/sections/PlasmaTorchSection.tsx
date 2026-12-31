import { Img } from "@/components/ui/Img";
import { plasmaGasification } from "@/content/technology";

const features = [
  {
    title: "Ultra-high temperature",
    description: "Electric arc torches generate an ultra-high-temperature plasma field.",
    icon: "temperature",
  },
  {
    title: "Molecular decomposition",
    description: "Waste is deconstructed at a molecular level rather than simply burned.",
    icon: "energy",
  },
];

function FeatureIcon({ type }: { type: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-5 w-5"
      aria-hidden="true"
    >
      {type === "temperature" ? (
        <>
          <path d="M14 14.76V5a3 3 0 0 0-6 0v9.76a5 5 0 1 0 6 0Z" />
          <path d="M11 10v8" />
        </>
      ) : (
        <path d="m13 2-9 12h7l-1 8 10-13h-7l1-7Z" />
      )}
    </svg>
  );
}

export function PlasmaTorchSection() {
  return (
    <section className="relative isolate scroll-mt-28 overflow-hidden bg-page py-12 sm:py-16 lg:py-20">
      {/* Background decorations */}
      <div className="pointer-events-none absolute -left-36 -top-48 -z-10 h-[380px] w-[380px] rounded-full bg-[#DDF0E7] opacity-80 blur-3xl" />
      <div className="pointer-events-none absolute right-0 top-0 -z-10 h-[300px] w-[300px] rounded-full bg-green-light opacity-60 blur-3xl" />

      {/* Dot pattern */}
      <div className="pointer-events-none absolute right-12 top-10 hidden grid-cols-8 gap-4 opacity-50 lg:grid">
        {Array.from({ length: 64 }).map((_, i) => (
          <span key={i} className="h-1 w-1 rounded-full bg-green-2" />
        ))}
      </div>

      {/* Bottom decorative waves */}
      <div className="pointer-events-none absolute -bottom-28 -left-16 -z-10 h-44 w-[115%] -rotate-3 rounded-[50%] bg-gradient-to-r from-green via-green-2 to-[#DDF0E7]" />
      <div className="pointer-events-none absolute -bottom-36 -left-16 -z-10 h-48 w-[115%] -rotate-3 rounded-[50%] bg-[#DDF0E7]" />

      <div className="relative px-5 sm:px-24 lg:px-28">
        <div className="mx-auto grid w-full items-center gap-10 lg:grid-cols-2 lg:gap-10">
          {/* LEFT IMAGE */}
          <div className="relative">
            {/* Green decorative frame */}
            <div className="absolute -left-3 -top-3 h-full w-full rounded-[22px] border-[6px] border-green opacity-90" />

            {/* Image container */}
            <div className="group relative aspect-[1.18/1] overflow-hidden rounded-[20px] border-[5px] border-white bg-navy shadow-[0_20px_50px_rgba(16,46,74,0.16)]">
              <Img
                src="/images/technology/pl.png"
                alt="Plasma arc torch operating at ultra-high temperature"
                className="absolute inset-0 transition-transform duration-700 group-hover:scale-105"
              />

              {/* Image overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-navy-dark/50 via-transparent to-transparent" />
            </div>

            {/* Bottom-right green accent */}
            <div className="absolute -bottom-3 -right-3 -z-10 h-16 w-28 rounded-tr-[24px] rounded-br-[24px] bg-green-2" />
          </div>

          {/* RIGHT CONTENT */}
          <div className="relative z-10">
            {/* Eyebrow */}
            <div className="mb-4 flex items-center gap-3">
              <span className="h-[2px] w-8 bg-green" />
              <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-green sm:text-xs">
                Plasma Torch Technology
              </span>
            </div>

            {/* Heading */}
            <h2 className="text-2xl font-bold leading-[1.12] tracking-[-0.045em] text-navy sm:text-3xl lg:text-[38px]">
              Electric-Arc Torches at
              <span className="block">
                Ultra-High Temperature<span className="text-green">.</span>
              </span>
            </h2>

            {/* Short description */}
            <p className="mt-4 text-[14px] font-medium leading-relaxed text-muted sm:text-[15px]">
              Electric arc torches generate an ultra-high-temperature plasma field.
            </p>

            {/* Detailed description */}
            <p className="mt-4 text-[13px] leading-relaxed text-muted sm:text-[13.5px]">
              Electric-arc plasma torches generate an ultra-high-temperature plasma field. Within the
              reactor, waste is broken down at a molecular level rather than simply burned. The plasma
              torch temperature range is stated as {plasmaGasification.temperature.min} –{" "}
              {plasmaGasification.temperature.max} in the company&apos;s presentation.
            </p>

            {/* Feature cards */}
            <div className="mt-6 grid gap-3.5 sm:grid-cols-2">
              {features.map((feature) => (
                <div
                  key={feature.title}
                  className="group relative overflow-hidden rounded-2xl border border-line bg-white/90 p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-green/40 hover:shadow-lg"
                >
                  {/* Icon */}
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy text-green-2 transition-colors duration-300 group-hover:bg-green group-hover:text-white">
                    <FeatureIcon type={feature.icon} />
                  </div>

                  {/* Content */}
                  <h3 className="mt-4 text-[14.5px] font-bold tracking-tight text-navy sm:text-[15px]">
                    {feature.title}
                  </h3>
                  <p className="mt-1.5 text-[12.5px] leading-6 text-muted">{feature.description}</p>

                  {/* Decorative bottom shape */}
                  <div className="pointer-events-none absolute -bottom-9 -right-5 h-16 w-40 rotate-[-8deg] rounded-[50%] bg-green-light opacity-80 transition-all duration-300 group-hover:bg-[#D4EDE0]" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
