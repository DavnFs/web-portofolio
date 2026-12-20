import type { Metadata } from "next"
import Link from "next/link"
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react"
import { profile } from "@/content/profile"
import { experience } from "@/content/experience"
import { education, languages } from "@/content/education"
import { skillClusters } from "@/content/skills"
import { certifications } from "@/content/certifications"

export const metadata: Metadata = {
  title: "About & Engineering Background",
  description:
    "Engineering background, experience, education, core stack, and certifications of Davin Fausta Supriyadi.",
}

export default function AboutPage() {
  return (
    <div className="bg-white pt-12 pb-20 sm:pt-16 sm:pb-24">
      <div className="max-w-5xl mx-auto px-6 sm:px-8 space-y-16">
        {/* Header */}
        <header className="pb-12 border-b border-neutral-200 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-ink-muted">
            <span className="uppercase tracking-widest">About / Profile</span>
            <span>
              {profile.location} · {profile.timezone}
            </span>
          </div>

          <h1 className="text-h1 font-sans font-medium tracking-tight text-ink">
            {profile.name}
          </h1>

          <p className="text-lg sm:text-xl text-ink leading-relaxed max-w-3xl">
            Software Engineer Intern at{" "}
            <span className="font-editorial-italic text-accent font-normal">
              PT. BPR Arto Moro
            </span>{" "}
            &amp; Computer Engineering graduate from Politeknik Negeri Semarang.
          </p>

          <p className="text-sm sm:text-base text-ink-muted max-w-2xl leading-relaxed">
            {profile.bio.extended}
          </p>
        </header>

        {/* Engineering Ethos */}
        <section aria-label="Engineering ethos" className="pb-12 border-b border-neutral-200">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
            <div className="md:col-span-4 space-y-1">
              <span className="font-mono text-meta uppercase tracking-widest text-ink-muted">
                Philosophy
              </span>
              <h2 className="text-xl font-semibold text-ink">Engineering Ethos</h2>
            </div>

            <div className="md:col-span-8">
              <blockquote className="text-lg sm:text-xl font-editorial-italic text-ink border-l-2 border-accent pl-5 py-1 leading-relaxed">
                “{profile.ethos}”
              </blockquote>
            </div>
          </div>
        </section>

        {/* Experience */}
        <section aria-label="Experience" className="pb-12 border-b border-neutral-200">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
            <div className="md:col-span-4 space-y-1">
              <span className="font-mono text-meta uppercase tracking-widest text-ink-muted">
                Experience
              </span>
              <h2 className="text-xl font-semibold text-ink">Work &amp; Research</h2>
            </div>

            <div className="md:col-span-8 space-y-6">
              {experience.map((exp) => (
                <article
                  key={exp.id}
                  className="rounded-xl border border-neutral-200 bg-white p-6 space-y-3"
                >
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                    <h3 className="text-lg font-semibold text-ink">{exp.role}</h3>
                    <span className="font-mono text-xs text-accent">
                      {exp.period}
                    </span>
                  </div>
                  <div className="font-mono text-xs text-ink-muted">
                    {exp.organisation} · {exp.location}
                  </div>
                  <p className="text-sm text-ink-muted leading-relaxed">
                    {exp.summary}
                  </p>
                  <ul className="space-y-2 pt-1">
                    {exp.points.map((pt, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-sm text-slate-700 leading-relaxed"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 rounded-full bg-accent/70 shrink-0"
                        />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="flex flex-wrap gap-1.5 pt-3 border-t border-neutral-100">
                    {exp.stack.map((tech) => (
                      <span
                        key={tech}
                        className="font-mono text-[11px] px-2.5 py-1 rounded-md bg-neutral-50 border border-neutral-200/90 text-slate-700"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Education & Stack */}
        <section aria-label="Education and stack" className="pb-12 border-b border-neutral-200">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
            <div className="md:col-span-4 space-y-1">
              <span className="font-mono text-meta uppercase tracking-widest text-ink-muted">
                Foundation
              </span>
              <h2 className="text-xl font-semibold text-ink">
                Education &amp; Stack
              </h2>
            </div>

            <div className="md:col-span-8 space-y-6">
              <div className="rounded-xl border border-neutral-200 bg-neutral-50/60 p-6 space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                  <h3 className="text-lg font-semibold text-ink">
                    {education.degree} — {education.field}
                  </h3>
                  <span className="font-mono text-xs text-accent">
                    {education.period}
                  </span>
                </div>
                <div className="font-mono text-xs text-ink-muted">
                  {education.school} · {education.location}
                </div>
                <div className="pt-3 text-sm text-slate-700 leading-relaxed border-t border-neutral-200/80">
                  <span className="font-medium text-ink">Thesis: </span>
                  {education.thesis}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {skillClusters.map((cluster) => (
                  <div
                    key={cluster.id}
                    className="rounded-xl border border-neutral-200 bg-white p-5 space-y-3"
                  >
                    <h4 className="font-mono text-xs uppercase tracking-wider text-accent font-medium">
                      {cluster.name}
                    </h4>
                    <div className="flex flex-wrap gap-1.5">
                      {cluster.skills.map((skill) => (
                        <span
                          key={skill}
                          className="font-mono text-[11px] px-2.5 py-1 rounded-md bg-neutral-50 border border-neutral-200/90 text-slate-700"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 font-mono text-xs">
                {languages.map((lang) => (
                  <div
                    key={lang.name}
                    className="rounded-xl border border-neutral-200 bg-neutral-50/50 p-4"
                  >
                    <div className="text-ink-muted uppercase">{lang.name}</div>
                    <div className="text-ink font-medium mt-1">{lang.level}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Certifications */}
        <section aria-label="Certifications" className="pb-12 border-b border-neutral-200">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
            <div className="md:col-span-4 space-y-1">
              <span className="font-mono text-meta uppercase tracking-widest text-ink-muted">
                Credentials
              </span>
              <h2 className="text-xl font-semibold text-ink">Certifications</h2>
            </div>

            <div className="md:col-span-8 divide-y divide-neutral-200">
              {certifications.map((cert) => (
                <div
                  key={cert.title}
                  className="py-4 first:pt-0 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2"
                >
                  <div className="space-y-1">
                    <div className="text-sm sm:text-base font-medium text-ink">
                      {cert.verificationUrl ? (
                        <a
                          href={cert.verificationUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 hover:text-accent transition-colors"
                        >
                          <span>{cert.title}</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      ) : (
                        cert.title
                      )}
                    </div>
                    <div className="font-mono text-xs text-ink-muted">
                      {cert.issuer} · {cert.detail}
                    </div>
                  </div>
                  <span className="font-mono text-xs text-accent shrink-0">
                    {cert.date}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Navigation Links */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/work"
            className="inline-flex items-center gap-1.5 font-mono text-xs text-ink-muted hover:text-accent transition-colors py-2"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>View All Work</span>
          </Link>
          <Link
            href="/#contact"
            className="inline-flex items-center gap-1.5 font-mono text-xs text-accent hover:underline py-2"
          >
            <span>Get in touch</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  )
}
