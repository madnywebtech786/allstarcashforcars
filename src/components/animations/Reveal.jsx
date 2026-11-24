/**
 * Animation removed per client request (performance). Kept as a passthrough
 * so the ~240 call sites across every page don't need touching individually
 * — content renders in its final state immediately, no entrance effect.
 */
export function Reveal({ children, as: Tag = "div", className = "" }) {
  return <Tag className={className}>{children}</Tag>;
}
