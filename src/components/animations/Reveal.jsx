"use client";

import { useEffect, useRef, useState } from "react";

const TRANSFORMS = {
  up: "translateY(24px)",
  fade: "none",
  clip: "none",
};

/**
 * Shared IntersectionObserver pool, keyed by threshold. Scroll-reveal sections
 * use only a handful of distinct `amount` values across the site, so this
 * keeps the page to a few observers total instead of one per Reveal instance
 * (which is what made the previous Motion-based version expensive: every
 * Reveal ran its own independent scroll-linked subscription).
 */
const observers = new Map();

function getObserver(threshold) {
  let observer = observers.get(threshold);
  if (!observer) {
    const callbacks = new WeakMap();
    observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            callbacks.get(entry.target)?.(entry.target);
            observer.unobserve(entry.target);
            callbacks.delete(entry.target);
          }
        }
      },
      { threshold },
    );
    observer.callbacks = callbacks;
    observers.set(threshold, observer);
  }
  return observer;
}

function useInView(amount) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Element is already on screen on mount (above the fold) — skip the
    // observer round-trip and show it immediately rather than waiting a frame.
    const rect = el.getBoundingClientRect();
    const viewportH = window.innerHeight || document.documentElement.clientHeight;
    if (rect.top < viewportH * (1 - amount) && rect.bottom > 0) {
      setInView(true);
      return;
    }

    const observer = getObserver(amount);
    observer.callbacks.set(el, () => setInView(true));
    observer.observe(el);

    return () => {
      observer.unobserve(el);
      observer.callbacks.delete(el);
    };
  }, [amount]);

  return [ref, inView];
}

export function Reveal({
  children,
  as: Tag = "div",
  variant = "up",
  delay = 0,
  duration = 0.7,
  className = "",
  amount = 0.3,
}) {
  const [ref, inView] = useInView(amount);

  const style = {
    transitionProperty: variant === "clip" ? "clip-path" : "opacity, transform",
    transitionDuration: `${duration}s`,
    transitionDelay: `${delay}s`,
    transitionTimingFunction: "cubic-bezier(0.16, 1, 0.3, 1)",
    opacity: variant === "clip" ? 1 : inView ? 1 : 0,
    transform: variant === "clip" ? "none" : inView ? "none" : TRANSFORMS[variant],
    clipPath:
      variant === "clip"
        ? inView
          ? "inset(0 0 0% 0)"
          : "inset(0 0 100% 0)"
        : undefined,
  };

  return (
    <Tag ref={ref} className={className} style={style}>
      {children}
    </Tag>
  );
}
