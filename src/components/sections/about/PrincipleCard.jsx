export function PrincipleCard({ principle, index }) {
  return (
    <div className="group relative isolate flex h-full flex-col overflow-hidden rounded-3xl border border-line-onDark bg-navy-900/60 p-9 transition-colors duration-500 hover:border-line-onDark-strong sm:p-10">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-3 -top-6 select-none font-display text-[7rem] font-semibold leading-none text-white/3"
      >
        {index}
      </span>

      <div className="relative">
        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent-hover">
          {principle.code}
        </p>
        <h3 className="mt-4 font-display text-2xl font-semibold leading-snug text-paper">
          {principle.title}
        </h3>
        <p className="mt-4 max-w-md text-[15px] leading-relaxed text-slate-300">
          {principle.copy}
        </p>
      </div>
    </div>
  );
}
