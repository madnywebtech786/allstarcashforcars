export function RouteLine({ children }) {
  return (
    <div className="relative">
      {/* Route spine — shown fully filled, no scroll-linked animation */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-6 top-2 bottom-2 w-px bg-linear-to-b from-accent to-accent-hover sm:left-1/2 sm:-translate-x-1/2"
      />

      {children}
    </div>
  );
}
