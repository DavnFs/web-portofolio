"use client"

import Link from "next/link"
import { motion, useReducedMotion } from "framer-motion"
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
      className="py-16 divide-y divide-line"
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
            className="py-12 sm:py-16 group will-change-[transform,opacity]"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-3 flex lg:flex-col justify-between items-baseline lg:items-start gap-2">
                <span className="font-mono text-xl text-accent font-medium">
                  ({project.index})
                </span>
                <div className="space-y-1 font-mono text-meta uppercase text-ink-muted">
                  <div>{project.projectType}</div>
                  <div>
                    {project.role} · {project.year}
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 space-y-4">
                <Link href={`/work/${project.slug}`} className="inline-block">
                  <h2 className="text-2xl sm:text-3xl font-sans font-medium text-ink group-hover:text-accent transition-colors">
                    {project.title}
                  </h2>
                </Link>
                <p className="text-body text-ink-muted leading-relaxed">
                  {project.summary}
                </p>
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {project.stack.map((item) => (
                    <span
                      key={item}
                      className="font-mono text-xs px-2 py-0.5 bg-surface border border-line text-ink-muted"
                    >
                      {item}
                    </span>
                  ))}
                </div>
                <div className="pt-3 flex flex-wrap items-center gap-x-6 gap-y-2">
                  <Link
                    href={`/work/${project.slug}`}
                    className="font-mono text-xs uppercase tracking-wider text-accent inline-flex items-center gap-1.5 group-hover:underline"
                  >
                    <span>Read full case study</span>
                    <span aria-hidden="true">→</span>
                  </Link>
                  {repoLink && (
                    <a
                      href={repoLink.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-xs text-ink-muted hover:text-accent transition-colors inline-flex items-center gap-1.5"
                    >
                      <span>
                        {repoLink.kind === "organization"
                          ? `GitHub Org: ${repoLink.label}`
                          : repoLink.label}
                      </span>
                      <span aria-hidden="true">↗</span>
                    </a>
                  )}
                </div>
              </div>

              <div className="lg:col-span-4">
                <Link
                  href={`/work/${project.slug}`}
                  aria-label={`View ${project.title} architecture diagram`}
                  className="block relative aspect-[16/9] w-full bg-white border border-line rounded-media overflow-hidden group-hover:border-accent/60 transition-colors"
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
