import type { Metadata } from "next"
import { CASE_STUDIES } from "@/content/case-studies/types"
import { archiveProjects } from "@/content/archive"
import { FeaturedCaseStudies } from "@/components/work/featured-case-studies"
import { MermaidChart } from "@/components/diagrams/mermaid-chart"
import { ArrowUpRight } from "lucide-react"

export const metadata: Metadata = {
  title: "Work & Project Archive",
  description:
    "Selected engineering case studies and technical archive spanning Edge AI, ROS1 autonomous vehicle telemetry, backend services, and mobile systems.",
}

export default function WorkIndexPage() {
  return (
    <div className="bg-white">
      <div className="max-w-5xl mx-auto px-6 sm:px-8 pt-12 pb-20 sm:pt-16 sm:pb-24">
        {/* Page Header */}
        <header className="pb-12 border-b border-neutral-200 space-y-4">
          <div className="font-mono text-meta uppercase tracking-widest text-ink-muted">
            Index / 01 — 0{CASE_STUDIES.length}
          </div>
          <h1 className="text-h1 font-sans font-medium text-ink tracking-tight">
            Selected{" "}
            <span className="font-editorial-italic font-normal text-accent">
              work
            </span>{" "}
            &amp; archive.
          </h1>
          <p className="text-body-lg text-ink-muted max-w-2xl leading-relaxed">
            In-depth case studies covering edge computer vision, autonomous vehicle
            telemetry, backend architecture, and privacy-first mobile engineering,
            alongside an archive of earlier tools and experiments.
          </p>
        </header>

        {/* Case Studies */}
        <FeaturedCaseStudies studies={CASE_STUDIES} />

        {/* Archive Grid */}
        <section
          id="archive"
          aria-label="Project archive"
          className="pt-16 border-t border-neutral-200"
        >
          <div className="pb-8 space-y-2">
            <span className="font-mono text-meta uppercase tracking-widest text-ink-muted">
              Supplementary Records
            </span>
            <h2 className="text-h2 font-sans font-medium text-ink">
              Project{" "}
              <span className="font-editorial-italic font-normal text-accent">
                archive
              </span>
            </h2>
            <p className="text-sm text-ink-muted">
              Earlier utilities, client platforms, and embedded prototypes built
              between 2023 and 2025.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {archiveProjects.map((row) => (
              <article
                key={row.title}
                className="group flex flex-col justify-between bg-white border border-neutral-200 rounded-xl overflow-hidden hover:border-neutral-300 hover:shadow-sm transition-all duration-200"
              >
                <div>
                  <div className="relative aspect-[16/9] w-full bg-white border-b border-neutral-200/80 overflow-hidden">
                    <MermaidChart
                      diagramId={row.diagramId}
                      alt={row.diagramAlt}
                      compact
                    />
                  </div>
                  <div className="p-5 space-y-2.5">
                    <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                      <span>{row.category}</span>
                      <span>{row.year}</span>
                    </div>
                    <h3 className="text-base font-semibold text-ink group-hover:text-accent transition-colors">
                      {row.title}
                    </h3>
                    <p className="text-sm text-ink-muted leading-relaxed">
                      {row.description}
                    </p>
                  </div>
                </div>

                <div className="px-5 pb-5 pt-3 border-t border-neutral-100 flex items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-1.5">
                    {row.stack.slice(0, 3).map((tech) => (
                      <span
                        key={tech}
                        className="font-mono text-[10px] px-2 py-0.5 rounded bg-neutral-50 border border-neutral-200/90 text-slate-700"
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
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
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
