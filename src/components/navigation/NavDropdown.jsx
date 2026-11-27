"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { SERVICE_LINKS } from "@/components/navigation/navData";

export function NavDropdown({ isOpen }) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setMounted(true);
      return;
    }
    const timeout = setTimeout(() => setMounted(false), 200);
    return () => clearTimeout(timeout);
  }, [isOpen]);

  if (!mounted) return null;

  return (
    <div className="absolute left-1/2 top-full z-40 mt-3 w-screen max-w-md -translate-x-1/2 sm:left-0 sm:translate-x-0">
      <div
        className={`origin-top transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          isOpen ? "" : "pointer-events-none"
        }`}
        style={{
          transform: isOpen ? "translateY(0) scale(1)" : "translateY(-8px) scale(0.98)",
          opacity: isOpen ? 1 : 0,
        }}
      >
        <div className="overflow-hidden rounded-3xl border border-line-onDark bg-navy-950 shadow-[0_32px_64px_-24px_rgba(10,19,48,0.5)]">
          <div className="p-3">
            <p className="px-4 pt-3 pb-2 font-mono text-[10.5px] uppercase tracking-[0.16em] text-slate-500">
              What We Do
            </p>
            <ul>
              {SERVICE_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="group flex items-center justify-between gap-4 rounded-2xl px-4 py-3 text-[15px] text-slate-200 transition-colors hover:bg-white/5 hover:text-paper"
                  >
                    {link.label}
                    <ArrowUpRight
                      className="size-4 shrink-0 text-slate-500 opacity-0 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent-hover group-hover:opacity-100"
                      strokeWidth={2}
                    />
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-1 border-t border-line-onDark p-3 pt-4">
              <Link
                href="/services"
                className="flex items-center justify-between rounded-2xl bg-white/4 px-4 py-3 text-sm font-medium text-accent-hover transition-colors hover:bg-white/8"
              >
                View all services
                <ArrowUpRight className="size-4" strokeWidth={2} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
