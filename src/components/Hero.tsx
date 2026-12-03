import React from "react";
import {
  ArrowUpRightIcon,
  BotIcon,
  ChartIcon,
  CodeIcon,
  PaletteIcon,
  CpuIcon,
  GithubIcon,
  MapPinIcon,
} from "@/components/Icons";
import { PROFILE_LINKS } from "@/data/portfolioData";

export function Hero() {
  const pillars = [
    {
      icon: BotIcon,
      title: "AI Workflow Automation",
      desc: "Make.com, n8n, resilient webhooks & autonomous pipelines",
      color: "from-amber-500 to-orange-600",
    },
    {
      icon: ChartIcon,
      title: "Data & Research Analysis",
      desc: "OpsPulse AI, PandasAI, Streamlit & empirical health datasets",
      color: "from-cyan-500 to-blue-600",
    },
    {
      icon: CodeIcon,
      title: "Full-Stack Software Dev",
      desc: "Next.js, TypeScript, Python, PostgreSQL & SaaS products",
      color: "from-emerald-500 to-teal-600",
    },
    {
      icon: CpuIcon,
      title: "Agensi AI Skills",
      desc: "Production agent bundles by creator @daniel-emmanuel",
      color: "from-violet-600 to-indigo-600",
    },
    {
      icon: PaletteIcon,
      title: "Graphic Design & Branding",
      desc: "Commercial brand identities, product mockups & event campaigns",
      color: "from-rose-500 to-pink-600",
    },
  ];

  return (
    <section className="relative overflow-hidden border-b-2 border-borderline py-14 sm:py-20">
      <div className="pointer-events-none absolute -top-24 -left-24 h-80 w-80 rounded-full bg-blue-600/20 blur-3xl" />
      <div className="pointer-events-none absolute top-20 -right-24 h-80 w-80 rounded-full bg-amber-500/20 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex flex-wrap items-center gap-2 rounded-full border-2 border-brand/40 bg-surface px-4 py-1.5 text-xs font-bold text-brand shadow-sm">
              <span>Daniel Emmanuel</span>
              <span className="text-muted">•</span>
              <span className="text-highlight">DanovaAnalytics</span>
              <span className="text-muted">•</span>
              <span className="inline-flex items-center gap-1 text-muted">
                <MapPinIcon className="h-3.5 w-3.5" /> Jos, Nigeria
              </span>
            </div>

            <h1 className="text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl lg:text-6xl leading-[1.12]">
              Engineering{" "}
              <span className="bg-gradient-to-r from-blue-600 via-cyan-500 to-emerald-500 dark:from-sky-400 dark:via-cyan-300 dark:to-emerald-400 bg-clip-text text-transparent">
                Intelligent Systems
              </span>
              , Actionable Data & Bold Visual Brands.
            </h1>

            <p className="max-w-2xl text-base sm:text-lg font-medium text-muted leading-relaxed">
              Multi-disciplinary builder, Google AI Certified specialist, and
              founder of <strong className="text-foreground">DanovaAnalytics</strong>. I
              architect fault-tolerant AI automations, conversational analytics
              platforms like <strong className="text-foreground">OpsPulse AI</strong>,
              full-stack SaaS applications, modular{" "}
              <strong className="text-foreground">Agensi AI skills</strong>, and
              high-converting visual identities.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-600 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-600/25 hover:brightness-110 transition-all"
              >
                <span>Explore Featured Work</span>
                <ArrowUpRightIcon className="h-4 w-4" />
              </a>

              <a
                href={PROFILE_LINKS.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border-2 border-borderline bg-surface px-6 py-3.5 text-sm font-bold text-foreground hover:border-brand transition-all"
              >
                <GithubIcon className="h-4 w-4" />
                <span>GitHub: Danielnanshak1998</span>
              </a>

              <a
                href="#agensi"
                className="inline-flex items-center gap-2 rounded-xl border-2 border-amber-500/70 bg-amber-500/10 px-5 py-3.5 text-sm font-bold text-amber-700 dark:text-amber-300 hover:bg-amber-500/20 transition-all"
              >
                <span>Agensi: @daniel-emmanuel</span>
              </a>
            </div>
          </div>

          <div id="expertise" className="lg:col-span-5">
            <div className="rounded-2xl border-2 border-borderline bg-surface p-5 sm:p-6 shadow-xl space-y-3.5">
              <div className="flex items-center justify-between border-b border-borderline pb-3">
                <span className="text-xs font-extrabold uppercase tracking-wider text-brand">
                  Core Disciplines & Stack
                </span>
                <span className="rounded-md bg-emerald-500/15 px-2.5 py-0.5 text-xs font-bold text-emerald-700 dark:text-emerald-300">
                  Available for Projects
                </span>
              </div>

              {pillars.map((pillar) => {
                const IconComponent = pillar.icon;
                return (
                  <div
                    key={pillar.title}
                    className="flex items-start gap-3.5 rounded-xl border border-borderline bg-elevated/60 p-3.5 hover:border-brand transition-colors"
                  >
                    <div
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br ${pillar.color} text-white shadow`}
                    >
                      <IconComponent className="h-5 w-5" />
                    </div>
                    <div>
                      <h2 className="text-sm font-bold text-foreground">
                        {pillar.title}
                      </h2>
                      <p className="text-xs font-medium text-muted mt-0.5">
                        {pillar.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}