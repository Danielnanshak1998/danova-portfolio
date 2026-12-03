"use client";

import React, { useState } from "react";
import {
  ExternalLinkIcon,
  GithubIcon,
  SparklesIcon,
  CheckCircleIcon,
} from "@/components/Icons";
import { PROJECTS, Category } from "@/data/portfolioData";

const CATEGORIES: Category[] = [
  "All",
  "AI Automation",
  "Data & Research",
  "Software Dev",
  "Graphic Design",
];

export function ProjectShowcase() {
  const [activeCategory, setActiveCategory] = useState<Category>("All");

  const filteredProjects =
    activeCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeCategory);

  return (
    <section id="projects" className="py-16 sm:py-20 border-b-2 border-borderline">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between mb-10">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-lg bg-brand/15 px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-brand">
              <SparklesIcon className="h-3.5 w-3.5" />
              DanovaAnalytics & Engineering Portfolio
            </span>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
              Selected Systems, Research & Brand Work
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((category) => {
              const isSelected = activeCategory === category;
              return (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-xl px-4 py-2 text-xs sm:text-sm font-bold transition-all cursor-pointer border-2 ${
                    isSelected
                      ? "border-brand bg-brand text-white shadow-md"
                      : "border-borderline bg-surface text-foreground hover:border-brand"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              className="group flex flex-col justify-between rounded-2xl border-2 border-borderline bg-surface overflow-hidden shadow-md hover:border-brand hover:-translate-y-1 transition-all duration-200"
            >
              <div>
                <div className={`h-2.5 w-full bg-gradient-to-r ${project.accentGradient}`} />
                {project.imageUrl && (
                  <div className="h-48 w-full overflow-hidden border-b border-borderline bg-elevated">
                    <img
                      src={project.imageUrl}
                      alt={project.title}
                      className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                )}

                <div className="p-6 space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-lg bg-elevated px-2.5 py-1 text-xs font-extrabold text-foreground">
                      {project.category}
                    </span>
                    <span className="rounded-lg border border-brand/40 bg-brand/10 px-2.5 py-1 text-xs font-bold text-brand">
                      {project.badge}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-lg font-extrabold text-foreground group-hover:text-brand transition-colors">
                      {project.title}
                    </h3>
                    <p className="mt-2 text-sm font-medium text-muted leading-relaxed">
                      {project.summary}
                    </p>
                  </div>

                  <div className="flex items-start gap-2 rounded-xl bg-elevated/80 p-3 text-xs font-semibold text-foreground">
                    <CheckCircleIcon className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400 mt-0.5" />
                    <span>{project.impact}</span>
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-borderline bg-background px-2.5 py-1 text-xs font-bold text-muted"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {(project.liveUrl || project.repoUrl) && (
                <div className="flex items-center gap-4 border-t border-borderline bg-elevated/40 px-6 py-3.5">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-extrabold text-brand hover:underline"
                    >
                      <ExternalLinkIcon className="h-3.5 w-3.5" />
                      <span>Live App</span>
                    </a>
                  )}
                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-extrabold text-foreground hover:text-brand transition-colors"
                    >
                      <GithubIcon className="h-3.5 w-3.5" />
                      <span>Source Code</span>
                    </a>
                  )}
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}