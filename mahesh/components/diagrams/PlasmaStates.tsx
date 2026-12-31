const stages = [
  {
    number: "1",
    title: "Solid",
    description: (
      <>
        Lowest energy —
        <br />
        fixed structure
      </>
    ),
    icon: (
      <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round">
        <path d="M32 5 54 17v29L32 59 10 46V17L32 5Z" />
        <path d="M32 5v54M10 17l22 13 22-13M10 46l22-16 22 16M20 11l22 12v26L20 37V11Z" />
      </svg>
    ),
  },
  {
    number: "2",
    title: "Liquid",
    description: (
      <>
        Added energy —
        <br />
        particles flow
      </>
    ),
    icon: (
      <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M32 5C32 5 12 30 12 41a20 20 0 0 0 40 0C52 30 32 5 32 5Z" />
        <path d="M22 39c0 6 4 11 9 13" />
      </svg>
    ),
  },
  {
    number: "3",
    title: "Gas",
    description: (
      <>
        High energy —
        <br />
        free-moving particles
      </>
    ),
    icon: (
      <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 47h31a11 11 0 0 0 1-22 17 17 0 0 0-32-5A14 14 0 0 0 17 47Z" />
        <path d="M27 49l-4 5m17-5-4 5" />
      </svg>
    ),
  },
  {
    number: "4",
    title: "Plasma",
    description: (
      <>
        Highest energy — ionised,
        <br />
        electrically conductive
      </>
    ),
    icon: (
      <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round">
        <ellipse cx="32" cy="32" rx="27" ry="11" transform="rotate(45 32 32)" />
        <ellipse cx="32" cy="32" rx="27" ry="11" transform="rotate(-45 32 32)" />
        <ellipse cx="32" cy="32" rx="27" ry="11" />
        <circle cx="32" cy="32" r="5" />
      </svg>
    ),
  },
];

export function PlasmaStates() {
  return (
    <section
      id="plasma"
      className="relative isolate scroll-mt-28 overflow-hidden bg-page px-5 pt-24 pb-12 font-sans sm:px-24 lg:px-28 lg:pb-14"
    >
      {/* Background decorative elements */}
      <div className="pointer-events-none absolute -right-20 -top-32 h-[420px] w-[420px] rounded-full border-[35px] border-[#24865A]/[0.04]" />
      <div className="pointer-events-none absolute -bottom-40 -left-24 h-[350px] w-[650px] rotate-12 rounded-[50%] bg-[#D5EEE3]/50 blur-3xl" />

      <div className="relative">
        {/* Heading */}
        <div className="mb-8">
          <div className="mb-3 flex items-center gap-3">
            <span className="h-px w-8 bg-[#24865A]" />
            <span className="text-[11px] font-bold tracking-[0.2em] text-[#24865A] sm:text-xs">
              PLASMA FUNDAMENTALS
            </span>
          </div>

          <h2 className="max-w-4xl text-2xl font-extrabold leading-[1.15] tracking-tight text-[#102E4A] sm:text-3xl lg:text-[38px]">
            Unlocking the <span className="text-[#24865A]">Fourth State</span> of Matter.
          </h2>

          <p className="mt-3 max-w-3xl text-[14px] leading-7 text-[#718096] sm:text-[15px]">
            Plasma is considered the fourth state of matter. When sufficient energy is supplied, matter
            can enter a highly energised state containing ions and free electrons.
          </p>
        </div>

        {/* Main Card */}
        <div className="relative rounded-[22px] border border-[#DFE7E9] bg-white p-5 shadow-[0_8px_35px_rgba(16,46,74,0.06)] sm:p-8 lg:p-9">
          {/* Progress line */}
          <div className="absolute left-[12%] right-[12%] top-[40px] h-[3px] rounded-full bg-gradient-to-r from-[#B9DCCE] via-[#3B9B70] to-[#24865A] sm:top-[56px]" />

          {/* Stages */}
          <div className="relative grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-4 sm:gap-4">
            {stages.map((stage, index) => (
              <div key={stage.number} className="relative flex flex-col items-center text-center">
                {/* Number */}
                <div
                  className={`z-10 flex h-10 w-10 items-center justify-center rounded-full border-[2px] text-base font-bold shadow-sm transition-all duration-300 sm:h-12 sm:w-12 sm:text-lg ${
                    index === 3
                      ? "border-[#24865A] bg-gradient-to-br from-[#3B9B70] to-[#24865A] text-white shadow-[0_5px_20px_rgba(36,134,90,0.25)]"
                      : "border-[#DFE7E9] bg-white text-[#102E4A] hover:border-[#24865A]"
                  }`}
                >
                  {stage.number}
                </div>

                {/* Icon */}
                <div className="mt-3 flex h-[68px] w-[68px] items-center justify-center rounded-full bg-[#E8F3ED] text-[#102E4A] transition-all duration-300 hover:scale-105 hover:bg-[#D7EDE2] sm:h-[80px] sm:w-[80px]">
                  <div className="h-9 w-9 sm:h-10 sm:w-10">{stage.icon}</div>
                </div>

                {/* Title */}
                <h3 className="mt-2 text-lg font-bold tracking-tight text-[#102E4A] sm:text-xl">
                  {stage.title}
                </h3>

                {/* Description */}
                <p className="mt-1 text-[12.5px] leading-5 text-[#718096] sm:text-[13.5px]">
                  {stage.description}
                </p>
              </div>
            ))}
          </div>

          {/* Bottom Information Banner */}
          <div className="relative mt-8 flex items-center gap-3.5 overflow-hidden rounded-xl bg-[#102E4A] px-4 py-4 text-white sm:px-6 sm:py-5">
            {/* Decorative circles */}
            <div className="pointer-events-none absolute -bottom-16 -right-10 h-40 w-40 rounded-full border border-[#3B9B70]/30" />
            <div className="pointer-events-none absolute -bottom-12 -right-5 h-32 w-32 rounded-full border border-[#3B9B70]/30" />

            {/* Lightning icon */}
            <div className="relative flex shrink-0 items-center justify-center border-r border-[#3B9B70]/60 pr-3.5">
              <svg viewBox="0 0 32 32" className="h-7 w-7 fill-[#3B9B70]">
                <path d="M18 2 5 18h9l-2 12 15-19h-10l1-9Z" />
              </svg>
            </div>

            <p className="relative text-[12.5px] leading-6 text-white/90 sm:text-[13.5px]">
              <span className="mr-2 font-bold text-[#3B9B70]">Natural example:</span>
              Lightning is a natural example of plasma — a visible discharge of ionised, electrically
              conductive matter.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
