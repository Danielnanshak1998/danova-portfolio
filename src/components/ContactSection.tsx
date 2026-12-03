"use client";

import React, { useState } from "react";
import {
  CheckIcon,
  CopyIcon,
  GithubIcon,
  SendIcon,
  SparklesIcon,
} from "@/components/Icons";
import { PROFILE_LINKS } from "@/data/portfolioData";

const DISCIPLINES = [
  "AI Workflow Automation",
  "Data & Research Analysis (OpsPulse AI)",
  "Full-Stack Web / SaaS Development",
  "Custom Agensi AI Agent Skill",
  "Brand Identity & Graphic Design",
];

export function ContactSection() {
  const [selectedDiscipline, setSelectedDiscipline] = useState(DISCIPLINES[0]);
  const [senderName, setSenderName] = useState("");
  const [brief, setBrief] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "sent" | "error">("idle");
  const [statusMessage, setStatusMessage] = useState("");
  const [copiedEmail, setCopiedEmail] = useState(false);

  const formattedMessage = [
    `Service Needed: ${selectedDiscipline}`,
    `From: ${senderName.trim() || "Visitor"}`,
    `Project Brief: ${brief.trim()}`,
  ].join("\n");

  const mailtoHref = `mailto:${encodeURIComponent(
    PROFILE_LINKS.email
  )}?subject=${encodeURIComponent(
    `DanovaAnalytics Inquiry: ${selectedDiscipline}`
  )}&body=${encodeURIComponent(formattedMessage)}`;

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(PROFILE_LINKS.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    if (!brief.trim()) {
      setStatus("error");
      setStatusMessage("Please add a quick project brief before sending.");
      return;
    }

    setStatus("submitting");
    setStatusMessage("");

    const endpoint = process.env.NEXT_PUBLIC_CONTACT_ENDPOINT;

    if (endpoint) {
      try {
        const res = await fetch(endpoint, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            discipline: selectedDiscipline,
            name: senderName.trim() || "Anonymous Visitor",
            brief: brief.trim(),
            source: "danova-portfolio.vercel.app",
          }),
        });

        if (!res.ok) {
          throw new Error("Endpoint returned non-OK status");
        }

        setStatus("sent");
        setStatusMessage(
          "Your inquiry has been delivered! You can also launch your email app below if you want a direct copy in your Sent folder."
        );
        return;
      } catch {
        setStatus("error");
        setStatusMessage(
          "Could not reach the form server right now. Use the direct email button below to send it straight to DanovaAnalytics."
        );
        return;
      }
    }

    // No external backend configured: open mailto and display immediate on-page confirmation
    try {
      window.location.href = mailtoHref;
    } catch {
      // Ignore if popup/mailto is blocked by browser
    }

    setStatus("sent");
    setStatusMessage(
      `Inquiry prepared for ${PROFILE_LINKS.email}. If your mail app didn't open automatically, click "Open Email App" below.`
    );
  }

  function handleResetForm() {
    setSenderName("");
    setBrief("");
    setStatus("idle");
    setStatusMessage("");
  }

  return (
    <footer
      id="contact"
      className="py-16 sm:py-24 bg-[#070b12]/90 text-slate-100 border-t-2 border-slate-800"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-14">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-start">
          {/* Left Column: Direct Contact & Social Links */}
          <div className="lg:col-span-5 space-y-6">
            <span className="inline-block rounded-lg bg-emerald-500/15 px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-emerald-300">
              Work With DanovaAnalytics
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
              Let&apos;s Build Your Next AI, Data, or Brand System.
            </h2>
            <p className="text-sm sm:text-base font-medium text-slate-300 leading-relaxed">
              Available for freelance automation builds, analytics dashboards,
              full-stack engineering contracts, custom Agensi AI agent skills,
              and brand identity campaigns.
            </p>

            <div className="space-y-3 pt-1">
              <div className="flex items-center justify-between gap-3 rounded-2xl border border-slate-800 bg-slate-900/90 px-4 py-3.5">
                <div className="min-w-0">
                  <span className="block text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    Direct Email
                  </span>
                  <a
                    href={`mailto:${PROFILE_LINKS.email}`}
                    className="block truncate text-sm font-bold text-sky-400 hover:underline"
                  >
                    {PROFILE_LINKS.email}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-xs font-bold text-slate-200 hover:border-sky-400 transition-colors"
                >
                  {copiedEmail ? (
                    <>
                      <CheckIcon className="h-3.5 w-3.5 text-emerald-400" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <CopyIcon className="h-3.5 w-3.5 text-sky-400" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <a
                href={PROFILE_LINKS.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-3 rounded-2xl border border-slate-800 bg-slate-900/90 px-4 py-3.5 text-sm font-bold text-slate-200 hover:border-sky-400 transition-colors"
              >
                <span className="inline-flex items-center gap-2.5">
                  <GithubIcon className="h-4 w-4 text-sky-400" />
                  <span>github.com/Danielnanshak1998</span>
                </span>
                <span className="text-xs font-extrabold text-sky-400">Open -&gt;</span>
              </a>
            </div>

            <div className="inline-flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-900/70 px-4 py-2.5 text-xs font-semibold text-slate-300">
              <SparklesIcon className="h-4 w-4 text-amber-400" />
              <span>{PROFILE_LINKS.location}</span>
            </div>
          </div>

          {/* Right Column: Interactive Inquiry Form with Immediate Feedback */}
          <div className="lg:col-span-7 rounded-3xl border-2 border-slate-800 bg-slate-900/90 p-6 sm:p-8 shadow-2xl">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2.5">
                <label className="block text-xs font-extrabold uppercase tracking-wider text-sky-400">
                  1. Select Discipline
                </label>
                <div className="flex flex-wrap gap-2.5">
                  {DISCIPLINES.map((discipline) => {
                    const active = selectedDiscipline === discipline;
                    return (
                      <button
                        key={discipline}
                        type="button"
                        onClick={() => setSelectedDiscipline(discipline)}
                        className={`rounded-xl px-3.5 py-2 text-xs sm:text-sm font-bold transition-all border ${
                          active
                            ? "border-sky-400 bg-sky-500 text-slate-950 shadow-md"
                            : "border-slate-700 bg-slate-950 text-slate-200 hover:border-sky-500/60"
                        }`}
                      >
                        {discipline}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="inquiry-name"
                  className="block text-xs font-extrabold uppercase tracking-wider text-sky-400"
                >
                  2. Your Name or Organization
                </label>
                <input
                  id="inquiry-name"
                  type="text"
                  value={senderName}
                  onChange={(e) => setSenderName(e.target.value)}
                  placeholder="e.g. Luxe by RiRi / Tech4Dev Hiring Team"
                  className="w-full rounded-xl border-2 border-slate-700 bg-slate-950 px-4 py-3 text-sm font-medium text-white placeholder:text-slate-500 focus:border-sky-400 focus:outline-none"
                />
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="inquiry-brief"
                  className="block text-xs font-extrabold uppercase tracking-wider text-sky-400"
                >
                  3. Quick Project Brief
                </label>
                <textarea
                  id="inquiry-brief"
                  rows={4}
                  value={brief}
                  onChange={(e) => setBrief(e.target.value)}
                  placeholder="Tell me what you want to automate, analyze, build, or design..."
                  className="w-full rounded-xl border-2 border-slate-700 bg-slate-950 px-4 py-3 text-sm font-medium text-white placeholder:text-slate-500 focus:border-sky-400 focus:outline-none"
                />
              </div>

              {status !== "idle" && (
                <div
                  role="status"
                  className={`rounded-2xl border p-4 text-xs sm:text-sm font-semibold space-y-3 ${
                    status === "sent"
                      ? "border-emerald-500/50 bg-emerald-500/10 text-emerald-200"
                      : status === "error"
                      ? "border-rose-500/50 bg-rose-500/10 text-rose-200"
                      : "border-sky-500/50 bg-sky-500/10 text-sky-200"
                  }`}
                >
                  <p>{statusMessage}</p>
                  {status === "sent" && (
                    <div className="flex flex-wrap items-center gap-3 pt-1">
                      <a
                        href={mailtoHref}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-400 px-3.5 py-2 text-xs font-extrabold text-slate-950 hover:bg-emerald-300 transition-colors"
                      >
                        <span>Open Email App</span>
                      </a>
                      <button
                        type="button"
                        onClick={handleResetForm}
                        className="rounded-lg border border-slate-700 bg-slate-950 px-3.5 py-2 text-xs font-bold text-slate-200 hover:border-sky-400 transition-colors"
                      >
                        New Inquiry
                      </button>
                    </div>
                  )}
                </div>
              )}

              <button
                type="submit"
                disabled={status === "submitting"}
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 px-6 py-3.5 text-sm font-extrabold text-slate-950 shadow-lg hover:brightness-110 disabled:opacity-60 transition-all cursor-pointer"
              >
                <SendIcon className="h-4 w-4" />
                <span>
                  {status === "submitting"
                    ? "Sending..."
                    : "Send Inquiry to DanovaAnalytics"}
                </span>
              </button>
            </form>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-slate-800 pt-8 text-xs font-semibold text-slate-400">
          <span>© 2026 Daniel Emmanuel × DanovaAnalytics. All rights reserved.</span>
          <span>Built with Next.js, TypeScript &amp; High-Contrast Dark UI</span>
        </div>
      </div>
    </footer>
  );
}