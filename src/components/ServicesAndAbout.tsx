import React from "react";
import {
  CheckIcon,
  GithubIcon,
  SparklesIcon,
  TerminalIcon,
} from "@/components/Icons";
import { PROFILE_LINKS } from "@/data/portfolioData";

type ServiceKey = "automation" | "data" | "fullstack" | "agensi" | "design";

interface ServiceCardItem {
  key: ServiceKey;
  title: string;
  summary: string;
  deliverables: string[];
  accent: string;
}

const SERVICES_OFFERED: ServiceCardItem[] = [
  {
    key: "automation",
    title: "AI Workflow Automation",
    summary:
      "End-to-end automated pipelines, form-to-sheet workflows, and resilient webhook backends built for reliability.",
    deliverables: [
      "Make.com & n8n automations",
      "Webhook retry & queue handling",
      "Automated alerts & reporting",
    ],
    accent: "text-amber-400",
  },
  {
    key: "data",
    title: "Data & Research Analysis (OpsPulse AI)",
    summary:
      "Automated CSV cleaning, exploratory analysis, interactive visual dashboards, and multi-year dataset synthesis.",
    deliverables: [
      "OpsPulse AI & Streamlit apps",
      "Data cleaning & schema checks",
      "Empirical research datasets",
    ],
    accent: "text-cyan-400",
  },
  {
    key: "fullstack",
    title: "Full-Stack Web & SaaS Development",
    summary:
      "Responsive web apps, business order workflows, and database-backed tools engineered for real-world speed.",
    deliverables: [
      "Next.js & TypeScript apps",
      "Database & API workflows",
      "OrderPilot & custom SaaS builds",
    ],
    accent: "text-emerald-400",
  },
  {
    key: "agensi",
    title: "Custom Agensi AI Agent Skills",
    summary:
      "Packaged agent skills combining structured SKILL.md instructions, deterministic Python scripts, and evaluation rubrics.",
    deliverables: [
      "SKILL.md execution workflows",
      "Zero-dependency Python scripts",
      "Benchmark & audit rubrics",
    ],
    accent: "text-sky-400",
  },
  {
    key: "design",
    title: "Brand Identity & Graphic Design",
    summary:
      "Logos, business cards, social media campaign graphics, and event promotional flyers tailored for clear brand impact.",
    deliverables: [
      "Logo & brand visual marks",
      "Social media & promo flyers",
      "Event & product artwork",
    ],
    accent: "text-fuchsia-400",
  },
];

const ABOUT_POINTS = [
  "Based in Jos, Plateau State, Nigeria — building practical tools, automations, and visual identities for local and remote teams.",
  "Founder of DanovaAnalytics and creator on Agensi (@daniel-emmanuel) with published skills including Sme Ops Margin Auditor and Order Cashflow Leak Detector.",
  "Hands-on builder across AI workflow automation, Python/Streamlit/Gemini data analytics (OpsPulse AI), full-stack web apps, and graphic design.",
  "Rehabilitation science and therapy background that brings structured care, clear communication, and human-centered problem solving to every system.",
];

function renderServiceIcon(key: ServiceKey, accentClass: string) {
  if (key === "agensi") {
    return <TerminalIcon className={`h-5 w-5 ${accentClass}`} />;
  }
  return <SparklesIcon className={`h-5 w-5 ${accentClass}`} />;
}

export function ServicesAndAbout() {
  return (
    <div className="space-y-20 py-16 sm:py-20 border-b-2 border-slate-800">
      <section id="services" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="max-w-3xl space-y-3">
          <span className="inline-block rounded-lg bg-sky-500/15 px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-sky-400">
            Services Offered
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
            Practical Solutions Across Automation, Data, Code &amp; Design
          </h2>
          <p className="text-sm sm:text-base font-medium text-slate-300 leading-relaxed">
            Every engagement under DanovaAnalytics focuses on clear workflows,
            measurable output, and clean execution from day one.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES_OFFERED.map((service) => (
            <div
              key={service.title}
              className="flex flex-col justify-between rounded-2xl border-2 border-slate-800 bg-slate-900/90 p-6 shadow-lg hover:border-sky-500/60 transition-colors space-y-5"
            >
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-700 bg-slate-950">
                    {renderServiceIcon(service.key, service.accent)}
                  </div>
                  <h3 className="text-lg font-extrabold text-white">
                    {service.title}
                  </h3>
                </div>
                <p className="text-sm font-medium text-slate-300 leading-relaxed">
                  {service.summary}
                </p>
              </div>

              <ul className="space-y-2 pt-3 border-t border-slate-800">
                {service.deliverables.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-slate-200"
                  >
                    <CheckIcon className="h-4 w-4 shrink-0 text-emerald-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section id="about" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-center rounded-3xl border-2 border-slate-800 bg-slate-900/90 p-6 sm:p-10 shadow-2xl">
          <div className="lg:col-span-4 flex flex-col items-center text-center">
            <div className="relative h-64 w-64 sm:h-72 sm:w-72 overflow-hidden rounded-2xl border-2 border-sky-400/70 bg-slate-950 shadow-xl">
              <img
                src="/assets/profile-photo.jpg"
                alt="Daniel Emmanuel — Founder of DanovaAnalytics"
                className="h-full w-full object-cover"
              />
            </div>
            <span className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-emerald-400/40 bg-emerald-500/15 px-3.5 py-1 text-xs font-bold text-emerald-300">
              <SparklesIcon className="h-3.5 w-3.5" />
              <span>{PROFILE_LINKS.location}</span>
            </span>
          </div>

          <div className="lg:col-span-8 space-y-5">
            <span className="inline-block rounded-lg bg-amber-500/15 px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-amber-300">
              About Me
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
              Daniel Emmanuel —{" "}
              <span className="bg-gradient-to-r from-sky-400 via-cyan-300 to-emerald-400 bg-clip-text text-transparent">
                {PROFILE_LINKS.brandName}
              </span>
            </h2>
            <p className="text-sm sm:text-base font-medium text-slate-300 leading-relaxed">
              I&apos;m Daniel Emmanuel, a builder, data analyst, automation
              specialist, and graphic designer operating from Jos, Plateau State.
              Through DanovaAnalytics, I create dependable software tools,
              automated data pipelines, AI agent skills, and clean visual
              branding for businesses, researchers, and creators.
            </p>

            <ul className="space-y-2.5 pt-1">
              {ABOUT_POINTS.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-2.5 text-sm font-medium text-slate-200"
                >
                  <CheckIcon className="h-4 w-4 shrink-0 text-emerald-400 mt-1" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap items-center gap-3 pt-3">
              <a
                href="#contact"
                className="inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-blue-600 via-cyan-600 to-emerald-600 px-5 py-3 text-sm font-extrabold text-white shadow-lg hover:brightness-110 transition-all"
              >
                Start a Conversation
              </a>
              <a
                href={PROFILE_LINKS.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border-2 border-slate-700 bg-slate-950 px-5 py-3 text-sm font-bold text-slate-100 hover:border-sky-400 transition-colors"
              >
                <GithubIcon className="h-4 w-4 text-sky-400" />
                <span>Danielnanshak1998</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}