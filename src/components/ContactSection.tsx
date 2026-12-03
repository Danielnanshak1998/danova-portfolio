"use client";

import React, { useState } from "react";
import {
  SendIcon,
  CopyIcon,
  CheckIcon,
  GithubIcon,
  MailIcon,
  MapPinIcon,
} from "@/components/Icons";
import { PROFILE_LINKS } from "@/data/portfolioData";

export function ContactSection() {
  const [selectedService, setSelectedService] = useState("AI Workflow Automation");
  const [clientName, setClientName] = useState("");
  const [projectBrief, setProjectBrief] = useState("");
  const [copied, setCopied] = useState(false);

  const services = [
    "AI Workflow Automation",
    "Data & Research Analysis (OpsPulse AI)",
    "Full-Stack Web / SaaS Development",
    "Custom Agensi AI Agent Skill",
    "Brand Identity & Graphic Design",
  ];

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PROFILE_LINKS.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const mailtoHref = `mailto:${PROFILE_LINKS.email}?subject=${encodeURIComponent(
    `[${PROFILE_LINKS.brandName}] Inquiry: ${selectedService}`
  )}&body=${encodeURIComponent(
    `Hi Daniel,\n\nMy name is ${clientName || "[Your Name]"}.\nService Needed: ${selectedService}\n\nProject Details:\n${projectBrief}`
  )}`;

  return (
    <footer id="contact" className="py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-5">
            <span className="inline-block rounded-lg bg-brand/15 px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-brand">
              Work With DanovaAnalytics
            </span>
            <h2 className="text-3xl font-extrabold text-foreground sm:text-4xl">
              Let&apos;s Build Your Next AI, Data, or Brand System.
            </h2>
            <p className="text-sm sm:text-base font-medium text-muted leading-relaxed">
              Available for freelance automation builds, analytics dashboards,
              full-stack engineering contracts, custom Agensi AI agent skills, and
              brand identity campaigns.
            </p>

            <div className="space-y-3 pt-2">
              <div className="flex items-center gap-3 text-sm font-bold text-foreground">
                <MapPinIcon className="h-4 w-4 text-brand" />
                <span>{PROFILE_LINKS.location}</span>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-2 rounded-xl border border-borderline bg-surface px-3.5 py-2 text-xs sm:text-sm font-bold text-foreground">
                  <MailIcon className="h-4 w-4 text-brand" />
                  {PROFILE_LINKS.email}
                </span>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-elevated px-3.5 py-2 text-xs font-bold text-foreground hover:bg-blue-600 hover:text-white transition-colors cursor-pointer"
                >
                  {copied ? (
                    <>
                      <CheckIcon className="h-3.5 w-3.5" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <CopyIcon className="h-3.5 w-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <div className="pt-2">
                <a
                  href={PROFILE_LINKS.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-extrabold text-brand hover:underline"
                >
                  <GithubIcon className="h-4 w-4" />
                  <span>github.com/Danielnanshak1998</span>
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-2xl border-2 border-borderline bg-surface p-6 sm:p-8 shadow-lg space-y-5">
              <div>
                <label className="block text-xs font-extrabold uppercase tracking-wider text-muted mb-2">
                  1. Select Discipline
                </label>
                <div className="flex flex-wrap gap-2">
                  {services.map((service) => {
                    const isActive = selectedService === service;
                    return (
                      <button
                        type="button"
                        key={service}
                        aria-pressed={isActive}
                        onClick={() => setSelectedService(service)}
                        className={`rounded-xl px-3.5 py-2 text-xs font-bold border-2 transition-all cursor-pointer ${
                          isActive
                            ? "border-blue-500 bg-blue-600 text-white shadow-md shadow-blue-600/25"
                            : "border-slate-300 dark:border-slate-700 bg-[#f2ede2] dark:bg-[#080c14] text-slate-900 dark:text-slate-100 hover:border-blue-500"
                        }`}
                      >
                        {service}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="block text-xs font-extrabold uppercase tracking-wider text-muted mb-1.5">
                  2. Your Name or Organization
                </label>
                <input
                  type="text"
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  placeholder="e.g., Luxe by RiRi / Tech4Dev Hiring Team"
                  className="w-full rounded-xl border-2 border-borderline bg-background px-4 py-2.5 text-sm font-medium text-foreground focus:border-blue-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-extrabold uppercase tracking-wider text-muted mb-1.5">
                  3. Quick Project Brief
                </label>
                <textarea
                  rows={3}
                  value={projectBrief}
                  onChange={(e) => setProjectBrief(e.target.value)}
                  placeholder="Tell me what you want to automate, analyze, build, or design..."
                  className="w-full rounded-xl border-2 border-borderline bg-background px-4 py-2.5 text-sm font-medium text-foreground focus:border-blue-500 focus:outline-none"
                />
              </div>

              <a
                href={mailtoHref}
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 via-cyan-600 to-emerald-600 px-6 py-3.5 text-sm font-extrabold text-white shadow-lg hover:brightness-110 transition-all"
              >
                <SendIcon className="h-4 w-4" />
                <span>Send Inquiry to DanovaAnalytics</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-14 border-t border-borderline pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-semibold text-muted">
          <p>
            &copy; 2026 Daniel Emmanuel &times; DanovaAnalytics. All rights reserved.
          </p>
          <p>Built with Next.js, TypeScript &amp; High-Contrast Design.</p>
        </div>
      </div>
    </footer>
  );
}