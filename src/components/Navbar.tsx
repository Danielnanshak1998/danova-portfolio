"use client";

import React, { useState } from "react";
import {
  GithubIcon,
  SparklesIcon,
  MenuIcon,
  XIcon,
} from "@/components/Icons";
import { PROFILE_LINKS } from "@/data/portfolioData";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    
    { label: "Expertise", href: "/#expertise" },
    { label: "Projects & OpsPulse AI", href: "/#projects" },
    { label: "Agensi Skills", href: "/#agensi" },
    { label: "Services", href: "#services" },
    { label: "About", href: "#about" },
    { label: "Hire / Contact", href: "/#contact" },
  ];

  return (
    <header className="sticky top-0 z-50 border-b-2 border-slate-800 bg-[#0b111e]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <a href="/" className="flex items-center gap-3 group">
          <img
            src="/assets/da-logo.jpg"
            alt="DanovaAnalytics Logo"
            className="h-10 w-10 rounded-xl object-cover border-2 border-slate-700 shadow-sm shrink-0 group-hover:scale-105 transition-transform"
          />
          <span className="leading-tight block">
            <span className="block font-bold tracking-tight text-white text-base sm:text-lg">
              Daniel Emmanuel
            </span>
            <span className="flex items-center gap-1 text-xs font-semibold text-sky-400">
              <SparklesIcon className="h-3 w-3" />
              <span>{PROFILE_LINKS.brandName}</span>
            </span>
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-7">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-semibold text-slate-300 hover:text-sky-400 transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <a
            href={PROFILE_LINKS.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-2 rounded-xl border-2 border-slate-700 bg-slate-900 px-3.5 py-2 text-xs font-bold text-slate-100 hover:border-sky-400 transition-colors"
          >
            <GithubIcon className="h-4 w-4 text-sky-400" />
            <span>Danielnanshak1998</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle Menu"
            className="md:hidden inline-flex items-center justify-center rounded-xl border-2 border-slate-700 bg-slate-900 p-2 text-slate-100"
          >
            {mobileOpen ? <XIcon className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t-2 border-slate-800 bg-[#0b111e] px-4 py-4 space-y-3">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="block rounded-lg px-3 py-2 text-sm font-bold text-slate-100 hover:bg-slate-800"
            >
              {item.label}
            </a>
          ))}
          <a
            href={PROFILE_LINKS.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 rounded-lg bg-slate-900 px-3 py-2 text-sm font-bold text-sky-400"
          >
            <GithubIcon className="h-4 w-4" />
            <span>GitHub (@Danielnanshak1998)</span>
          </a>
        </div>
      )}
    </header>
  );
}