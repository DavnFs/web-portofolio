"use client"

import { Cpu, Server, Smartphone, Terminal } from "lucide-react"
import { skillClusters } from "@/content/skills"

const CLUSTER_ICONS = {
  "backend-cloud": Server,
  "frontend-mobile": Smartphone,
  "edge-ai-robotics": Cpu,
  "engineering-qa": Terminal,
} as const

export function StackSection() {
  return (
    <section
      id="stack"
      aria-label="Core stack and capabilities"
      className="border-b border-neutral-200/80 bg-neutral-50/50"
    >
      <div className="max-w-5xl mx-auto px-6 sm:px-8 py-16 sm:py-24">
        {/* Section Header */}
        <div className="mb-12 space-y-2">
          <div className="font-mono text-meta uppercase tracking-widest text-ink-muted">
            03 / Stack &amp; Capabilities
          </div>
          <h2 className="text-h2 font-sans font-medium tracking-tight text-ink">
            Core stack{" "}
            <span className="font-editorial-italic font-normal text-accent">
              &amp;
            </span>{" "}
            capabilities
          </h2>
          <p className="text-sm sm:text-base text-ink-muted max-w-2xl leading-relaxed">
            Production tools and runtimes used daily across full-stack enterprise web
            apps, mobile clients, backend services, and edge perception systems.
          </p>
        </div>

        {/* Clean 4-Column Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {skillClusters.map((cluster, idx) => {
            const Icon =
              CLUSTER_ICONS[cluster.id as keyof typeof CLUSTER_ICONS] ?? Terminal

            return (
              <div
                key={cluster.id}
                className="rounded-xl border border-neutral-200 bg-white p-6 flex flex-col gap-5 transition-colors duration-200 hover:border-neutral-300"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-neutral-200 bg-neutral-50 text-ink">
                      <Icon className="h-4 w-4 text-accent" aria-hidden="true" />
                    </span>
                    <span className="font-mono text-[11px] text-ink-muted">
                      0{idx + 1}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-base font-semibold tracking-tight text-ink">
                      {cluster.name}
                    </h3>
                    <p className="mt-1 text-xs text-ink-muted leading-relaxed lg:min-h-[3.25rem]">
                      {cluster.description}
                    </p>
                  </div>
                </div>

                <ul className="flex flex-wrap gap-1.5 pt-4 border-t border-neutral-100">
                  {cluster.skills.map((skill) => (
                    <li
                      key={skill}
                      className="font-mono text-[11px] px-2.5 py-1 rounded-md border border-neutral-200/90 bg-neutral-50 text-slate-700"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
