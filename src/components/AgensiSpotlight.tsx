import React from "react";
import {
  PackageIcon,
  TerminalIcon,
  CheckIcon,
  SparklesIcon,
  ExternalLinkIcon,
} from "@/components/Icons";
import { AGENSI_SKILLS, PROFILE_LINKS } from "@/data/portfolioData";

export function AgensiSpotlight() {
  return (
    <section
      id="agensi"
      className="py-16 sm:py-20 border-b-2 border-borderline bg-elevated/40"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border-2 border-amber-500/60 bg-surface p-6 sm:p-10 shadow-xl">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between border-b-2 border-borderline pb-6">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-amber-500/15 px-3.5 py-1 text-xs font-extrabold text-amber-700 dark:text-amber-300">
                <SparklesIcon className="h-3.5 w-3.5" />
                <span>Agensi Marketplace Creator</span>
              </div>
              <h2 className="mt-2 text-2xl sm:text-4xl font-extrabold text-foreground">
                Modular AI Agent Skills by{" "}
                <span className="text-amber-600 dark:text-amber-400">
                  @{PROFILE_LINKS.agensiCreatorHandle}
                </span>
              </h2>
              <p className="mt-2 max-w-2xl text-sm sm:text-base font-medium text-muted">
                Production-tested AI agent skill packages combining structured{" "}
                <code className="rounded bg-elevated px-1.5 py-0.5 font-mono text-xs font-bold text-foreground">
                  SKILL.md
                </code>{" "}
                instructions, deterministic Python scripts, and domain evaluation rubrics.
              </p>
            </div>

            <div className="shrink-0 rounded-2xl border-2 border-borderline bg-elevated px-5 py-4">
              <span className="block text-xs font-bold uppercase tracking-wider text-muted">
                Creator Handle
              </span>
              <span className="mt-1 flex items-center gap-2 font-mono text-lg font-extrabold text-foreground">
                <TerminalIcon className="h-5 w-5 text-brand" />
                {PROFILE_LINKS.agensiCreatorHandle}
              </span>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            {AGENSI_SKILLS.map((skill) => (
              <a
                key={skill.slug}
                href={skill.storeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`group flex flex-col justify-between rounded-2xl border-2 ${skill.accentColor} bg-background p-6 space-y-5 shadow-md hover:-translate-y-1 hover:shadow-xl transition-all duration-200`}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs font-extrabold text-brand">
                      <PackageIcon className="h-4 w-4" />
                      {skill.slug}
                    </span>
                    <span className="rounded-full bg-emerald-500/20 px-3 py-0.5 text-xs font-extrabold text-emerald-700 dark:text-emerald-300">
                      {skill.status}
                    </span>
                  </div>

                  <h3 className="text-xl font-extrabold text-foreground group-hover:text-brand transition-colors">
                    {skill.name}
                  </h3>
                  <p className="text-sm font-medium text-muted leading-relaxed">
                    {skill.tagline}
                  </p>

                  <ul className="space-y-2 pt-2 border-t border-borderline">
                    {skill.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-foreground"
                      >
                        <CheckIcon className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-2">
                  <span className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-xs sm:text-sm font-extrabold text-white shadow group-hover:bg-blue-500 transition-colors">
                    <span>Get Skill on Agensi Store</span>
                    <ExternalLinkIcon className="h-4 w-4" />
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}