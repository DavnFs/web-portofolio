import type { Metadata } from "next"
import { CASE_STUDIES } from "@/content/case-studies/types"
import { archiveProjects } from "@/content/archive"
import { FeaturedCaseStudies } from "@/components/work/featured-case-studies"
import { MermaidChart } from "@/components/diagrams/mermaid-chart"

export const metadata: Metadata = {
  title: "Work & Project Archive",
  description:
    "Selected engineering case studies and technical archive spanning backend services, computer vision, robotics, and mobile systems.",
}

export default function WorkIndexPage() {
  return (
    <div className="pt-28 sm:pt-36 pb-24">
      <div className="max-w-canvas mx-auto px-5 sm:px-8 lg:px-12">
        {/* Page Header */}
        <header className="pb-16 border-b border-line">
          <div className="font-mono text-meta uppercase tracking-widest text-ink-muted mb-4">
            Index // 01 — 04
          </div>
          <h1 className="text-display sm:text-h1 font-sans font-medium text-ink tracking-tight">
            Selected <span className="font-editorial-italic font-normal text-accent">work</span> &amp; archive.
          </h1>
          <p className="text-body-lg text-ink-muted mt-6 max-w-2xl leading-relaxed">
            In-depth case studies with measured results and technical decisions, accompanied by a catalogue of earlier utilities and experiments.
          </p>
        </header>

        {/* Featured Case Studies Section */}
        <FeaturedCaseStudies studies={CASE_STUDIES} />

        {/* Archive Table Section */}
        <section id="archive" aria-label="Project archive" className="pt-16 border-t border-line">
          <div className="pb-8">
            <span className="font-mono text-meta uppercase tracking-widest text-ink-muted">
              Supplementary Records
            </span>
            <h2 className="text-h2 font-sans font-medium text-ink mt-2">
              Project <span className="font-editorial-italic font-normal text-accent">archive</span>
            </h2>
            <p className="text-sm text-ink-muted mt-2">
              Earlier tools, client systems, and IoT prototypes built between 2023 and 2025.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {archiveProjects.map((row) => (
              <article
                key={row.title}
                className="group flex flex-col justify-between bg-white border border-line rounded-media overflow-hidden hover:border-accent transition-colors"
              >
                <div>
                  <div className="relative aspect-[16/9] w-full bg-white border-b border-line overflow-hidden">
                    <MermaidChart
                      diagramId={row.diagramId}
                      alt={row.diagramAlt}
                      compact
                    />
                  </div>
                  <div className="p-5 space-y-3">
                    <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                      <span>{row.category}</span>
                      <span>{row.year}</span>
                    </div>
                    <h3 className="text-lg font-sans font-medium text-ink group-hover:text-accent transition-colors">
                      {row.title}
                    </h3>
                    <p className="text-sm text-ink-muted leading-relaxed">
                      {row.description}
                    </p>
                  </div>
                </div>

                <div className="px-5 pb-5 pt-3 border-t border-line/60 flex items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-1.5">
                    {row.stack.slice(0, 3).map((tech) => (
                      <span
                        key={tech}
                        className="font-mono text-[10px] px-2 py-0.5 bg-surface border border-line text-ink-muted"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  {row.url ? (
                    <a
                      href={row.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-xs text-ink-muted hover:text-accent transition-colors inline-flex items-center gap-1 shrink-0"
                    >
                      <span>Repo</span>
                      <span>↗</span>
                    </a>
                  ) : (
                    <span className="font-mono text-xs text-ink-muted/50">—</span>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}
