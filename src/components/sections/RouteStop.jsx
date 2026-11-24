export function RouteStop({ icon, code, title, copy, index = 0 }) {
  const side = index % 2 === 0 ? "left" : "right";

  return (
    <li
      className={`relative flex gap-6 pb-20 last:pb-0 sm:gap-0 ${
        side === "left" ? "sm:flex-row" : "sm:flex-row-reverse"
      }`}
    >
      <div className="hidden sm:block sm:w-[calc(50%-3rem)]">
        <StopContent code={code} title={title} copy={copy} side={side} />
      </div>

      <div className="relative z-10 flex w-14 shrink-0 justify-center sm:w-24">
        <div className="relative flex size-14 items-center justify-center rounded-full border border-navy-950/12 bg-paper shadow-[0_12px_32px_-14px_rgba(10,19,48,0.3)] sm:size-16">
          <span aria-hidden="true" className="absolute inset-0 rounded-full bg-accent" />
          <span className="relative text-navy-950 [&_svg]:size-6">{icon}</span>
        </div>
      </div>

      <div className="min-w-0 flex-1 sm:hidden">
        <StopContent code={code} title={title} copy={copy} side="left" />
      </div>

      <div className="hidden sm:block sm:w-[calc(50%-3rem)]" aria-hidden="true" />
    </li>
  );
}

function StopContent({ code, title, copy, side }) {
  return (
    <div className="relative">
      {/* Connector notch — visually plugs the card into the shared route spine */}
      <span
        aria-hidden="true"
        className={`absolute top-9 hidden h-px w-6 bg-navy-950/12 sm:block ${
          side === "left" ? "-right-6" : "-left-6"
        }`}
      />

      <div
        className={`group relative overflow-hidden rounded-[22px] border border-navy-950/8 bg-white p-8 shadow-[0_1px_0_0_rgba(10,19,48,0.04)] transition-shadow duration-500 ease-out hover:shadow-[0_28px_56px_-28px_rgba(10,19,48,0.22)] sm:p-9 ${
          side === "right" ? "sm:text-right" : ""
        }`}
      >
        {/* Single accent edge, facing the spine */}
        <span
          aria-hidden="true"
          className={`absolute inset-y-0 w-0.75 bg-amber-500 ${
            side === "right" ? "left-0" : "right-0"
          }`}
        />

        {/* Ambient glow */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute -top-16 size-48 rounded-full bg-accent opacity-16 blur-3xl ${
            side === "right" ? "-right-16" : "-left-16"
          }`}
        />

        <div className="relative">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent-hover">
            Stop {code}
          </p>
          <h3 className="mt-3 font-display text-2xl font-semibold text-navy-950 sm:text-[1.75rem]">
            {title}
          </h3>
          <p
            className={`mt-3 text-[15px] leading-relaxed text-slate-600 sm:max-w-[32ch] ${
              side === "right" ? "sm:ml-auto" : ""
            }`}
          >
            {copy}
          </p>
        </div>
      </div>
    </div>
  );
}
