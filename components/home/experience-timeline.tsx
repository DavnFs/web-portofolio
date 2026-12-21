"use client"

import { motion, useReducedMotion } from "framer-motion"
import { GraduationCap } from "lucide-react"
import { experience } from "@/content/experience"
import { education } from "@/content/education"

export function ExperienceTimeline() {
  const prefersReduced = Boolean(useReducedMotion())

  return (
    <section
      id="experience"
      aria-label="Experience"
      className="border-b border-neutral-200/80 bg-neutral-50/50"
    >
      <div className="max-w-5xl mx-auto px-6 sm:px-8 py-16 sm:py-24">
        {/* Section Header */}
        <div className="mb-12 space-y-2">
          <div className="font-mono text-meta uppercase tracking-widest text-ink-muted">
            01 / Experience
          </div>
          <h2 className="text-h2 font-sans font-medium tracking-tight text-ink">
            Engineering{" "}
            <span className="font-editorial-italic font-normal text-accent">
              timeline
            </span>
          </h2>
          <p className="text-sm sm:text-base text-ink-muted max-w-2xl leading-relaxed">
            Software engineering, applied computer vision research, and real-time
            autonomous vehicle telemetry across industry and research teams.
          </p>
        </div>

        {/* Vertical Timeline */}
        <div className="relative pl-6 sm:pl-8 border-l border-neutral-200 space-y-8">
          {experience.map((item, idx) => {
            const isCurrent = item.period.toLowerCase().includes("present")

            return (
              <motion.article
                key={item.id}
                initial={prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0.96, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{
                  duration: prefersReduced ? 0.01 : 0.25,
                  delay: prefersReduced ? 0 : idx * 0.04,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="relative"
              >
                {/* Timeline Node */}
                <span
                  aria-hidden="true"
                  className={`absolute -left-[29px] sm:-left-[37px] top-7 h-2.5 w-2.5 rounded-full ring-4 ring-neutral-50 ${
                    isCurrent ? "bg-accent" : "bg-neutral-300"
                  }`}
                />

                {/* Experience Card */}
                <div className="rounded-xl border border-neutral-200 bg-white p-6 sm:p-7 transition-colors duration-200 hover:border-neutral-300">
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 sm:gap-4">
                    <div className="space-y-1">
                      <h3 className="text-lg sm:text-xl font-semibold tracking-tight text-ink">
                        {item.role}
                      </h3>
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-ink-muted">
                        <span className="font-medium text-ink">
                          {item.organisation}
                        </span>
                        <span aria-hidden="true" className="text-neutral-300">
                          ·
                        </span>
                        <span className="font-mono text-xs">{item.location}</span>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 shrink-0">
                      <span className="font-mono text-xs px-2.5 py-1 rounded-md border border-neutral-200 bg-neutral-50 text-ink">
                        {item.period}
                      </span>
                    </div>
                  </div>

                  <p className="mt-4 text-sm sm:text-[15px] text-ink-muted leading-relaxed">
                    {item.summary}
                  </p>

                  <ul className="mt-4 space-y-2.5">
                    {item.points.map((point, pointIdx) => (
                      <li
                        key={pointIdx}
                        className="flex items-start gap-3 text-sm sm:text-[15px] text-slate-700 leading-relaxed"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 rounded-full bg-accent/70 shrink-0"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 pt-4 border-t border-neutral-100 flex flex-wrap gap-1.5">
                    {item.stack.map((tech) => (
                      <span
                        key={tech}
                        className="font-mono text-[11px] px-2.5 py-1 rounded-md border border-neutral-200/90 bg-neutral-50 text-slate-700"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            )
          })}
        </div>

        {/* Education Credential Strip */}
        <div className="mt-10 rounded-xl border border-neutral-200 bg-white px-6 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-start sm:items-center gap-3.5">
            <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-neutral-200 bg-neutral-50 text-accent">
              <GraduationCap className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <div className="text-sm font-semibold text-ink">
                {education.school}
              </div>
              <div className="text-xs text-ink-muted">
                {education.degree} · {education.field}
              </div>
            </div>
          </div>
          <span className="font-mono text-xs text-ink-muted sm:shrink-0">
            {education.period} · {education.location}
          </span>
        </div>
      </div>
    </section>
  )
}
