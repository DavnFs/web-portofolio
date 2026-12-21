"use client"

import { useState } from "react"
import Link from "next/link"
import { motion, useReducedMotion } from "framer-motion"
import { ArrowRight, ArrowUpRight, Maximize2 } from "lucide-react"
import { CASE_STUDIES, type CaseStudyMeta } from "@/content/case-studies/types"
import { MermaidChart } from "@/components/diagrams/mermaid-chart"
import { trackEvent } from "@/lib/analytics"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"

export function SelectedWork() {
  const [activeStudy, setActiveStudy] = useState<CaseStudyMeta | null>(null)
  const prefersReduced = Boolean(useReducedMotion())
  const featuredStudies = CASE_STUDIES.filter((cs) => cs.featured)

  return (
    <section
      id="work"
      aria-label="Selected work"
      className="border-b border-neutral-200/80 bg-white"
    >
      <div className="max-w-5xl mx-auto px-6 sm:px-8 py-16 sm:py-24">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div className="space-y-2">
            <div className="font-mono text-meta uppercase tracking-widest text-ink-muted">
              02 / Selected Work
            </div>
            <h2 className="text-h2 font-sans font-medium tracking-tight text-ink">
              Featured{" "}
              <span className="font-editorial-italic font-normal text-accent">
                case studies
              </span>
            </h2>
            <p className="text-sm sm:text-base text-ink-muted max-w-xl leading-relaxed">
              Engineering work spanning edge perception research, autonomous vehicle
              telemetry, marketplace architecture, and privacy-first mobile software.
            </p>
          </div>

          <Link
            href="/work"
            className="inline-flex items-center gap-1.5 min-h-[36px] font-mono text-xs text-ink-muted hover:text-accent transition-colors shrink-0"
          >
            <span>All work &amp; archive</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        {/* Clean 2x2 Minimalist Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {featuredStudies.map((project, idx) => (
            <motion.article
              key={project.slug}
              initial={prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0.96, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{
                duration: prefersReduced ? 0.01 : 0.25,
                delay: prefersReduced ? 0 : idx * 0.04,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group rounded-xl border border-neutral-200 bg-white overflow-hidden transition-all duration-200 hover:border-neutral-300 hover:shadow-sm flex flex-col"
            >
              {/* Diagram Preview Surface */}
              <div className="border-b border-neutral-200/80 bg-neutral-50/40 p-4">
                <button
                  type="button"
                  onClick={() => {
                    setActiveStudy(project)
                    trackEvent("case_study_open", {
                      slug: project.slug,
                      source: "home_quick_view",
                    })
                  }}
                  aria-label={`Open quick overview for ${project.title}`}
                  className="relative block w-full aspect-[16/9] rounded-lg border border-neutral-200/90 bg-white overflow-hidden text-left hover:border-accent/40 transition-colors cursor-pointer"
                >
                  <MermaidChart
                    diagramId={project.diagramId}
                    alt={project.heroMedia.alt}
                    compact
                  />
                </button>
              </div>

              {/* Card Body */}
              <div className="p-6 flex flex-col justify-between gap-5 flex-1">
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
                    <div className="inline-flex items-center gap-2">
                      <span className="text-accent font-medium">
                        {project.index}
                      </span>
                      <span className="text-neutral-300">/</span>
                      <span className="text-ink-muted">
                        {project.projectType}
                      </span>
                    </div>
                    <span className="text-ink-muted">{project.year}</span>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold tracking-tight text-ink group-hover:text-accent transition-colors">
                      <Link
                        href={`/work/${project.slug}`}
                        onClick={() =>
                          trackEvent("case_study_open", {
                            slug: project.slug,
                            source: "home_title",
                          })
                        }
                      >
                        {project.title}
                      </Link>
                    </h3>
                    <p className="mt-1 font-mono text-xs text-ink-muted">
                      {project.role}
                      {project.organisation ? ` · ${project.organisation}` : ""}
                    </p>
                  </div>

                  <p className="text-sm text-slate-600 leading-relaxed">
                    {project.summary}
                  </p>

                  {/* Scannable Key Specs / Outcomes */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {project.outcomes.map((outcome) => (
                      <span
                        key={outcome}
                        className="font-mono text-[11px] px-2.5 py-0.5 rounded-full border border-blue-200/80 bg-blue-50/70 text-accent"
                      >
                        {outcome}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="space-y-4">
                  {/* Stack Chips */}
                  <div className="flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="font-mono text-[11px] px-2.5 py-1 rounded-md border border-neutral-200/90 bg-neutral-50 text-slate-700"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Card Actions */}
                  <div className="pt-4 border-t border-neutral-100 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={() => {
                          setActiveStudy(project)
                          trackEvent("case_study_open", {
                            slug: project.slug,
                            source: "home_quick_view_btn",
                          })
                        }}
                        className="inline-flex items-center gap-1.5 min-h-[38px] px-3 py-1.5 rounded-lg border border-neutral-200 bg-white text-xs font-medium text-ink hover:border-neutral-300 hover:bg-neutral-50 transition-colors cursor-pointer"
                      >
                        <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Quick Overview</span>
                      </button>

                      <Link
                        href={`/work/${project.slug}`}
                        onClick={() =>
                          trackEvent("case_study_open", {
                            slug: project.slug,
                            source: "home_case_study_btn",
                          })
                        }
                        className="inline-flex items-center gap-1.5 min-h-[38px] px-2 py-1.5 font-mono text-xs text-accent hover:underline"
                      >
                        <span>Full Case Study</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    </div>

                    {project.repoUrl && (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 min-h-[38px] font-mono text-xs text-ink-muted hover:text-ink transition-colors"
                      >
                        <span>GitHub</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Interactive Case Study Quick-Overview Modal */}
      <Dialog
        open={Boolean(activeStudy)}
        onOpenChange={(open) => {
          if (!open) setActiveStudy(null)
        }}
      >
        <DialogContent className="w-[calc(100vw-2rem)] max-w-2xl max-h-[85vh] overflow-y-auto rounded-xl border border-neutral-200 bg-white p-6 sm:p-8 shadow-xl">
          {activeStudy && (
            <div className="space-y-6">
              <DialogHeader className="text-left space-y-2 pr-8">
                <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-ink-muted">
                  <span className="text-accent font-medium">
                    {activeStudy.index}
                  </span>
                  <span>/</span>
                  <span>{activeStudy.projectType}</span>
                  <span>·</span>
                  <span>{activeStudy.year}</span>
                </div>
                <DialogTitle className="text-2xl font-semibold tracking-tight text-ink">
                  {activeStudy.title}
                </DialogTitle>
                <DialogDescription className="text-sm text-ink-muted leading-relaxed">
                  {activeStudy.role}
                  {activeStudy.organisation ? ` · ${activeStudy.organisation}` : ""}
                </DialogDescription>
              </DialogHeader>

              <div className="relative aspect-[16/9] w-full rounded-lg border border-neutral-200 bg-white overflow-hidden">
                <MermaidChart
                  diagramId={activeStudy.diagramId}
                  alt={activeStudy.heroMedia.alt}
                />
              </div>

              <div className="space-y-3">
                <h4 className="font-mono text-xs uppercase tracking-wider text-ink-muted">
                  Summary
                </h4>
                <p className="text-sm sm:text-[15px] text-slate-700 leading-relaxed">
                  {activeStudy.summary}
                </p>
              </div>

              <div className="space-y-3">
                <h4 className="font-mono text-xs uppercase tracking-wider text-ink-muted">
                  Key Engineering Work
                </h4>
                <ul className="space-y-2">
                  {activeStudy.highlights.map((item, index) => (
                    <li
                      key={index}
                      className="flex items-start gap-2.5 text-sm text-slate-700 leading-relaxed"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 rounded-full bg-accent shrink-0"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {activeStudy.stack.map((tech) => (
                  <span
                    key={tech}
                    className="font-mono text-[11px] px-2.5 py-1 rounded-md border border-neutral-200 bg-neutral-50 text-slate-700"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="pt-4 border-t border-neutral-200 flex flex-wrap items-center justify-between gap-3">
                <Link
                  href={`/work/${activeStudy.slug}`}
                  onClick={() => setActiveStudy(null)}
                  className="inline-flex items-center gap-2 min-h-[42px] px-4 py-2 rounded-lg bg-ink text-white text-xs font-medium hover:bg-slate-800 transition-colors"
                >
                  <span>Read Full Case Study</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>

                {activeStudy.repoUrl && (
                  <a
                    href={activeStudy.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 min-h-[42px] px-3 py-2 rounded-lg border border-neutral-200 font-mono text-xs text-ink hover:border-neutral-300 hover:bg-neutral-50 transition-colors"
                  >
                    <span>View Repository</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  )
}
