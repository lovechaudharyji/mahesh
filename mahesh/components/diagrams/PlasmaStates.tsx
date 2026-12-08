import { plasmaFundamentals } from "@/content/technology";
import { Reveal } from "@/components/ui/Reveal";

export function PlasmaStates() {
  const states = plasmaFundamentals.states;

  return (
    <div className="rounded-2xl border border-line bg-white p-6 shadow-sm sm:p-8">
      <div className="relative">
        {/* Energy progression bar */}
        <div className="absolute top-[22px] right-2 left-2 h-1.5 rounded-full bg-gradient-to-r from-blue-light via-green-2 to-green" aria-hidden />
        <ol className="relative grid grid-cols-4 gap-2">
          {states.map((state, i) => (
            <Reveal key={state.name} delay={i * 100}>
              <li className="flex flex-col items-center text-center">
                <span
                  className={`grid size-11 place-items-center rounded-full border-2 text-[13px] font-bold ${
                    i === states.length - 1
                      ? "border-green bg-green text-white"
                      : "border-line bg-white text-navy"
                  }`}
                >
                  {i + 1}
                </span>
                <h3 className="mt-3 text-[14px] font-bold text-navy">{state.name}</h3>
                <p className="mt-1 hidden text-[12px] leading-snug text-muted sm:block">{state.note}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>

      <div className="mt-8 rounded-xl bg-navy p-5">
        <div className="flex items-center gap-3">
          <svg width="26" height="26" viewBox="0 0 24 24" aria-hidden className="shrink-0">
            <path d="M13 2 4 14h6l-1 8 9-12h-6z" fill="#3B9B70" />
          </svg>
          <p className="text-[13px] leading-relaxed text-white/80">
            <span className="font-semibold text-white">Natural example: </span>
            {plasmaFundamentals.naturalExample}
          </p>
        </div>
      </div>
    </div>
  );
}
