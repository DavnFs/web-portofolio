"use client"

import Link from "next/link"
import { motion, useReducedMotion } from "framer-motion"
import { ArrowRight, ArrowUpRight } from "lucide-react"
import type { CaseStudyMeta } from "@/content/case-studies/types"
import { MermaidChart } from "@/components/diagrams/mermaid-chart"
import {
  getCaseStudyItemMotion,
  resolveCaseStudyRepoLink,
} from "@/lib/motion/work-list-motion"

interface FeaturedCaseStudiesProps {
  studies: CaseStudyMeta[]
}

export function FeaturedCaseStudies({ studies }: FeaturedCaseStudiesProps) {
  const prefersReduced = Boolean(useReducedMotion())

  return (
    <section
      aria-label="Featured case studies"
      className="py-12 space-y-6"
    >
      {studies.map((project, idx) => {
        const motionProps = getCaseStudyItemMotion(idx, prefersReduced)
        const repoLink = resolveCaseStudyRepoLink(project)

        return (
          <motion.article
            key={project.slug}
            data-testid="featured-case-study-item"
            data-slug={project.slug}
            initial={motionProps.initial}
            whileInView={motionProps.whileInView}
            viewport={motionProps.viewport}
            transition={motionProps.transition}
            className="group rounded-xl border border-neutral-200 bg-white overflow-hidden transition-all duration-200 hover:border-neutral-300 hover:shadow-sm"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div className="lg:col-span-7 p-6 sm:p-7 flex flex-col justify-between gap-5">
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
                    <div className="inline-flex items-center gap-2">
                      <span className="text-accent font-medium">
                        {project.index}
                      </span>
                      <span className="text-neutral-300">/</span>
                      <span className="text-ink-muted">{project.projectType}</span>
                    </div>
                    <span className="text-ink-muted">{project.year}</span>
                  </div>

                  <div>
                    <Link href={`/work/${project.slug}`} className="inline-block">
                      <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-ink group-hover:text-accent transition-colors">
                        {project.title}
                      </h2>
                    </Link>
                    <p className="mt-1 font-mono text-xs text-ink-muted">
                      {project.role}
                      {project.organisation ? ` · ${project.organisation}` : ""}
                    </p>
                  </div>

                  <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                    {project.summary}
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="flex flex-wrap gap-1.5">
                    {project.stack.map((item) => (
                      <span
                        key={item}
                        className="font-mono text-[11px] px-2.5 py-1 rounded-md bg-neutral-50 border border-neutral-200/90 text-slate-700"
                      >
                        {item}
                      </span>
                    ))}
                  </div>

                  <div className="pt-4 border-t border-neutral-100 flex flex-wrap items-center justify-between gap-3">
                    <Link
                      href={`/work/${project.slug}`}
                      className="font-mono text-xs text-accent inline-flex items-center gap-1.5 hover:underline min-h-[36px]"
                    >
                      <span>Read full case study</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>

                    {repoLink && (
                      <a
                        href={repoLink.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-mono text-xs text-ink-muted hover:text-ink transition-colors inline-flex items-center gap-1 min-h-[36px]"
                      >
                        <span>
                          {repoLink.kind === "organization"
                            ? `GitHub Org: ${repoLink.label}`
                            : repoLink.label}
                        </span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 border-t lg:border-t-0 lg:border-l border-neutral-200/80 bg-neutral-50/40 p-4 flex items-center">
                <Link
                  href={`/work/${project.slug}`}
                  aria-label={`View ${project.title} architecture diagram`}
                  className="block relative aspect-[16/9] w-full bg-white border border-neutral-200 rounded-lg overflow-hidden group-hover:border-accent/40 transition-colors"
                >
                  <MermaidChart
                    diagramId={project.diagramId}
                    alt={project.heroMedia.alt}
                    compact
                  />
                </Link>
              </div>
            </div>
          </motion.article>
        )
      })}
    </section>
  )
}
