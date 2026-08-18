"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { navLinks, site } from "@/data/site";
import { Icon } from "./Icon";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-colors duration-300 ${
        scrolled
          ? "border-navy-700/60 bg-navy-950/90 shadow-lg shadow-navy-950/40 backdrop-blur-xl"
          : "border-white/10 bg-navy-950/70 backdrop-blur-md"
      }`}
    >
      <nav
        className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8"
        aria-label="Primary"
      >
        <Link href="/" className="flex min-w-0 items-center gap-3">
          <span
            className="grid size-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-electric-500 via-neon-indigo to-neon-purple font-display text-sm font-bold text-white shadow-lg shadow-electric-500/30"
            aria-hidden="true"
          >
            AI
          </span>
          <span className="min-w-0 leading-tight">
            <span className="block truncate font-display text-sm font-semibold text-white sm:text-base">
              {site.departmentCode} Department
            </span>
            <span className="block truncate text-[11px] text-slate-400">
              {site.collegeName}
            </span>
          </span>
        </Link>

        <ul className="hidden items-center gap-1 xl:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                aria-current={pathname === link.href ? "page" : undefined}
                className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                  pathname === link.href
                    ? "bg-white/10 text-neon-cyan"
                    : "text-slate-300 hover:bg-white/5 hover:text-white"
                }`}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <Link
            href="/contact#admission-enquiry"
            className="hidden rounded-xl bg-gradient-to-r from-electric-500 to-neon-indigo px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-electric-500/30 transition-transform hover:scale-[1.03] sm:inline-block"
          >
            Apply / Admission Enquiry
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="grid size-10 place-items-center rounded-lg text-slate-200 hover:bg-white/10 xl:hidden"
          >
            <Icon name={open ? "close" : "menu"} className="size-6" />
          </button>
        </div>
      </nav>

      <div
        id="mobile-menu"
        className={`overflow-hidden border-t border-white/10 bg-navy-950/95 backdrop-blur-xl transition-[max-height] duration-300 xl:hidden ${
          open ? "max-h-[80vh] overflow-y-auto" : "max-h-0"
        }`}
      >
        <ul className="space-y-1 px-4 py-4">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                onClick={() => setOpen(false)}
                aria-current={pathname === link.href ? "page" : undefined}
                className={`block rounded-lg px-3 py-2.5 text-sm font-medium ${
                  pathname === link.href
                    ? "bg-white/10 text-neon-cyan"
                    : "text-slate-300 hover:bg-white/5 hover:text-white"
                }`}
              >
                {link.label}
              </Link>
            </li>
          ))}
          <li className="pt-2">
            <Link
              href="/contact#admission-enquiry"
              onClick={() => setOpen(false)}
              className="block rounded-xl bg-gradient-to-r from-electric-500 to-neon-indigo px-4 py-3 text-center text-sm font-semibold text-white"
            >
              Apply / Admission Enquiry
            </Link>
          </li>
        </ul>
      </div>
    </header>
  );
}
