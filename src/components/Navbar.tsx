"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" },
  { label: "GitHub", href: "#github" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-800/80 bg-[#08101e]/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
        <a
          href="#"
          className="font-mono text-sm font-semibold tracking-tight text-slate-100 hover:text-sky-400 transition-colors"
        >
          dileep<span className="text-sky-400">.dev</span>
        </a>

        <nav className="hidden items-center gap-6 md:flex" aria-label="Main navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-slate-300 transition-colors hover:text-sky-400"
            >
              {link.label}
            </a>
          ))}
          <a
            href={PROFILE.resumePath}
            download
            className="rounded-md border border-sky-500/40 bg-sky-500/10 px-3.5 py-1.5 text-sm font-medium text-sky-300 transition-colors hover:bg-sky-500/20"
          >
            Resume
          </a>
        </nav>

        <button
          type="button"
          className="inline-flex items-center justify-center rounded-md border border-slate-700 p-2 text-slate-300 hover:text-white md:hidden"
          onClick={() => setOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          aria-expanded={open}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <nav
          className="border-t border-slate-800 bg-[#0b1526] px-4 py-3 md:hidden"
          aria-label="Mobile navigation"
        >
          <div className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="text-sm text-slate-200 hover:text-sky-400"
              >
                {link.label}
              </a>
            ))}
            <a
              href={PROFILE.resumePath}
              download
              onClick={() => setOpen(false)}
              className="w-fit rounded-md border border-sky-500/40 bg-sky-500/10 px-3.5 py-1.5 text-sm font-medium text-sky-300"
            >
              Download Resume (PDF)
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
