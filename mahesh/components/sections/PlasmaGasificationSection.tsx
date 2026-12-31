import { plasmaGasification } from "@/content/technology";

const outputIcons: Record<string, string> = {
  "Syngas (H₂ + CO)": "molecule",
  "Vitrified Slag": "diamond",
  "Recyclable Metals": "recycle",
};

function Icon({ type }: { type: string }) {
  const common = {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    className: "h-5 w-5",
    "aria-hidden": true as const,
  };

  switch (type) {
    case "bolt":
      return (
        <svg {...common}>
          <path d="m13 2-9 12h7l-1 8 10-13h-7l1-7Z" />
        </svg>
      );

    case "temperature":
      return (
        <svg {...common}>
          <path d="M14 14.76V5a3 3 0 0 0-6 0v9.76a5 5 0 1 0 6 0Z" />
          <path d="M11 11v7" />
          <circle cx="11" cy="19" r="2" />
        </svg>
      );

    case "molecule":
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="2.5" />
          <circle cx="5" cy="5" r="2" />
          <circle cx="19" cy="5" r="2" />
          <circle cx="5" cy="19" r="2" />
          <circle cx="19" cy="19" r="2" />
          <path d="m7 7 3 3m4 0 3-3m-7 7-3 3m7-3 3 3" />
        </svg>
      );

    case "droplet":
      return (
        <svg {...common}>
          <path d="M12 2.5S5 11 5 15.5a7 7 0 0 0 14 0C19 11 12 2.5 12 2.5Z" />
          <path d="M9 16a3 3 0 0 0 3 3" />
        </svg>
      );

    case "leaf":
      return (
        <svg {...common}>
          <path d="M20 4C10 3 4 7 4 14a6 6 0 0 0 6 6c7 0 11-6 10-16Z" />
          <path d="M4 20c3-5 7-8 12-11" />
        </svg>
      );

    case "layers":
      return (
        <svg {...common}>
          <path d="m12 3 9 5-9 5-9-5 9-5Z" />
          <path d="m3 12 9 5 9-5" />
          <path d="m3 16 9 5 9-5" />
        </svg>
      );

    case "diamond":
      return (
        <svg {...common}>
          <path d="M6 3h12l4 6-10 12L2 9l4-6Z" />
          <path d="M2 9h20M6 3l2 6 4 12 4-12 2-6" />
        </svg>
      );

    case "recycle":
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

export function PlasmaGasificationSection() {
  return (
    <section
      id="plasma-gasification"
      className="relative isolate scroll-mt-28 overflow-hidden bg-page py-16 sm:py-20 lg:py-24"
    >
      {/* Background decorations */}
      <div className="pointer-events-none absolute -left-32 -top-40 -z-10 h-[450px] w-[450px] rounded-full bg-green-light opacity-80 blur-3xl" />
      <div className="pointer-events-none absolute right-0 top-0 -z-10 h-[500px] w-[500px] rounded-full bg-blue-light opacity-50 blur-3xl" />

      <div className="relative px-5 sm:px-24 lg:px-28">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* LEFT — intro */}
          <div className="relative z-10">
            {/* Section label */}
            <div className="mb-5 flex items-center gap-3">
              <span className="h-[2px] w-8 bg-green" />
              <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-green sm:text-xs">
                Plasma Gasification
              </span>
            </div>

            {/* Heading */}
            <h2 className="max-w-[560px] text-3xl font-bold leading-[1.12] tracking-[-0.045em] text-navy sm:text-4xl lg:text-[44px]">
              Deconstructing Waste
              <span className="block">
                at a Molecular Level<span className="text-green">.</span>
              </span>
            </h2>

            {/* Description */}
            <p className="mt-5 max-w-[560px] text-[15px] leading-relaxed text-muted sm:text-base">
              {plasmaGasification.description}
            </p>

            {/* Temperature card */}
            <div className="mt-8 max-w-[520px] rounded-[22px] border border-green/30 bg-green-light/80 p-6">
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-green sm:text-xs">
                Plasma Torch Temperature Range
              </p>
              <h3 className="mt-2 text-3xl font-bold tracking-tight text-navy sm:text-[36px]">
                {plasmaGasification.temperature.min} – {plasmaGasification.temperature.max}
              </h3>
              <p className="mt-2 text-[12px] leading-5 text-muted">
                {plasmaGasification.temperature.label}
              </p>
            </div>

            {/* Main outputs */}
            <div className="mt-8">
              <div className="mb-4 flex items-center gap-4">
                <h3 className="shrink-0 text-[12px] font-bold uppercase tracking-[0.2em] text-muted">
                  Main Outputs
                </h3>
                <div className="h-px flex-1 bg-line" />
              </div>

              <div className="flex flex-wrap gap-3">
                {plasmaGasification.outputs.map((output) => (
                  <div
                    key={output}
                    className="flex items-center gap-3 rounded-xl border border-line bg-white/90 px-4 py-3 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-green/40 hover:shadow-md"
                  >
                    <span className="text-green">
                      <Icon type={outputIcons[output] ?? "molecule"} />
                    </span>
                    <span className="text-[13.5px] font-semibold text-navy">{output}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT — conversion mechanisms */}
          <div className="relative z-10">
            <div className="rounded-[24px] border border-line bg-white/95 p-6 shadow-[0_12px_40px_rgba(16,46,74,0.07)] backdrop-blur-md sm:p-8">
              {/* Card heading */}
              <div className="mb-5 flex items-center gap-4">
                <h3 className="shrink-0 text-[12px] font-bold uppercase tracking-[0.2em] text-muted sm:text-xs">
                  Conversion Mechanisms
                </h3>
                <div className="h-px flex-1 bg-line" />
              </div>

              {/* Mechanism list */}
              <div>
                {plasmaGasification.mechanisms.map((item, index) => (
                  <div
                    key={item.title}
                    className={`group flex gap-4 py-4 transition-all duration-300 sm:gap-5 ${
                      index !== plasmaGasification.mechanisms.length - 1
                        ? "border-b border-line"
                        : ""
                    }`}
                  >
                    <div className="w-7 shrink-0 pt-0.5 text-[15px] font-bold tracking-tight text-green-2 sm:w-8">
                      {String(index + 1).padStart(2, "0")}
                    </div>
                    <div className="min-w-0">
                      <h4 className="text-[15px] font-bold tracking-tight text-navy transition-colors duration-300 group-hover:text-green sm:text-base">
                        {item.title}
                      </h4>
                      <p className="mt-1 text-[13px] leading-6 text-muted sm:text-[13.5px]">
                        {item.text}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
