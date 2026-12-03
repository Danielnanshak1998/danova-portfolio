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
  const [senderEmail, setSenderEmail] = useState("");
  const [brief, setBrief] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "sent" | "error">("idle");
  const [feedbackText, setFeedbackText] = useState("");
  const [copiedEmail, setCopiedEmail] = useState(false);

  const formattedBrief = [
    `Discipline: ${selectedDiscipline}`,
    `From: ${senderName.trim() || "Not provided"}`,
    `Reply Email: ${senderEmail.trim() || "Not provided"}`,
    `Project Brief: ${brief.trim()}`,
  ].join("\n");

  const gmailComposeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    PROFILE_LINKS.email
  )}&su=${encodeURIComponent(
    `DanovaAnalytics Inquiry — ${selectedDiscipline}`
  )}&body=${encodeURIComponent(formattedBrief)}`;

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(PROFILE_LINKS.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!senderEmail.trim() || !senderEmail.includes("@")) {
      setStatus("error");
      setFeedbackText("Please enter a valid email address so I can reply to you.");
      return;
    }

    if (!brief.trim()) {
      setStatus("error");
      setFeedbackText("Please enter a quick project brief before sending.");
      return;
    }

    setStatus("submitting");
    setFeedbackText("Sending your inquiry directly to DanovaAnalytics...");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: "aeb17a8c-d749-48b7-8b91-d8134ce3f33b",
          subject: `New DanovaAnalytics Inquiry: ${selectedDiscipline}`,
          from_name: senderName.trim() || "DanovaAnalytics Portfolio Visitor",
          replyto: senderEmail.trim(),
          Discipline: selectedDiscipline,
          Name: senderName.trim() || "Website Visitor",
          Email: senderEmail.trim(),
          Brief: brief.trim(),
        }),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok || !data?.success) {
        throw new Error(data?.message || "Submission failed");
      }

      setStatus("sent");
      setFeedbackText(
        `Sent! Your inquiry has been dispatched to ${PROFILE_LINKS.email}. I will reply to ${senderEmail.trim()} shortly.`
      );
    } catch {
      setStatus("error");
      setFeedbackText(
        "Direct delivery hit a temporary network block. Click 'Send via Gmail' below to send it in one click."
      );
    }
  }

  function handleReset() {
    setSenderName("");
    setSenderEmail("");
    setBrief("");
    setStatus("idle");
    setFeedbackText("");
  }

  return (
    <footer
      id="contact"
      className="py-16 sm:py-24 bg-[#070b12]/90 text-slate-100 border-t-2 border-slate-800"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-14">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-start">
          {/* Left Column */}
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
                    href={gmailComposeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block truncate text-sm font-bold text-sky-400 hover:underline"
                  >
                    {PROFILE_LINKS.email}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-xs font-bold text-slate-200 hover:border-sky-400 transition-colors cursor-pointer"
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

          {/* Right Column: Inquiry Form */}
          <div className="lg:col-span-7 rounded-3xl border-2 border-slate-800 bg-slate-900/90 p-6 sm:p-8 shadow-2xl">
            <form onSubmit={handleSubmit} className="space-y-5">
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
                        className={`rounded-xl px-3.5 py-2 text-xs sm:text-sm font-bold transition-all border cursor-pointer ${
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

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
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
                    placeholder="e.g. Luxe by RiRi"
                    className="w-full rounded-xl border-2 border-slate-700 bg-slate-950 px-4 py-3 text-sm font-medium text-white placeholder:text-slate-500 focus:border-sky-400 focus:outline-none"
                  />
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="inquiry-email"
                    className="block text-xs font-extrabold uppercase tracking-wider text-sky-400"
                  >
                    3. Your Email Address *
                  </label>
                  <input
                    id="inquiry-email"
                    type="email"
                    required
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border-2 border-slate-700 bg-slate-950 px-4 py-3 text-sm font-medium text-white placeholder:text-slate-500 focus:border-sky-400 focus:outline-none"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="inquiry-brief"
                  className="block text-xs font-extrabold uppercase tracking-wider text-sky-400"
                >
                  4. Quick Project Brief *
                </label>
                <textarea
                  id="inquiry-brief"
                  rows={4}
                  required
                  value={brief}
                  onChange={(e) => setBrief(e.target.value)}
                  placeholder="Tell me what you want to automate, analyze, build, or design..."
                  className="w-full rounded-xl border-2 border-slate-700 bg-slate-950 px-4 py-3 text-sm font-medium text-white placeholder:text-slate-500 focus:border-sky-400 focus:outline-none"
                />
              </div>

              {status !== "idle" && (
                <div
                  role="status"
                  aria-live="polite"
                  className={`rounded-2xl border p-4 text-xs sm:text-sm font-semibold space-y-3 ${
                    status === "sent"
                      ? "border-emerald-500/60 bg-emerald-500/15 text-emerald-100"
                      : status === "error"
                      ? "border-rose-500/60 bg-rose-500/15 text-rose-100"
                      : "border-sky-500/60 bg-sky-500/15 text-sky-100"
                  }`}
                >
                  <p>{feedbackText}</p>
                  <div className="flex flex-wrap items-center gap-2.5 pt-1">
                    <a
                      href={gmailComposeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-400 px-3.5 py-2 text-xs font-extrabold text-slate-950 hover:bg-emerald-300 transition-colors"
                    >
                      <span>Send via Gmail</span>
                    </a>
                    {status === "sent" && (
                      <button
                        type="button"
                        onClick={handleReset}
                        className="rounded-lg border border-slate-700 bg-slate-950 px-3.5 py-2 text-xs font-bold text-slate-200 hover:border-sky-400 transition-colors cursor-pointer"
                      >
                        Send Another Inquiry
                      </button>
                    )}
                  </div>
                </div>
              )}

              <div className="flex flex-wrap items-center gap-3">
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

                <a
                  href={gmailComposeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full sm:w-auto items-center justify-center rounded-xl border-2 border-slate-700 bg-slate-950 px-5 py-3 text-xs sm:text-sm font-bold text-slate-200 hover:border-sky-400 transition-colors"
                >
                  Compose in Gmail -&gt;
                </a>
              </div>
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