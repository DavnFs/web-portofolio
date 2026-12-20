import type { Metadata } from "next"
import Link from "next/link"
import Image from "next/image"
import { notFound } from "next/navigation"
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react"
import { getCaseStudy, getAllCaseStudySlugs } from "@/lib/case-studies"
import { profile } from "@/content/profile"
import { MermaidChart } from "@/components/diagrams/mermaid-chart"

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  const slugs = getAllCaseStudySlugs()
  return slugs.map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const study = await getCaseStudy(slug)
  if (!study) return { title: "Case Study Not Found" }

  const { frontmatter } = study
  return {
    title: `(${frontmatter.index}) ${frontmatter.title}`,
    description: frontmatter.summary,
    openGraph: {
      title: `${frontmatter.title} — ${profile.name}`,
      description: frontmatter.summary,
      type: "article",
      images: frontmatter.heroMedia?.src ? [frontmatter.heroMedia.src] : [],
    },
  }
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params
  const study = await getCaseStudy(slug)

  if (!study) {
    notFound()
  }

  const { frontmatter, content, nextProject, diagramId } = study

  return (
    <article className="bg-white pt-10 sm:pt-14 pb-20">
      <div className="max-w-5xl mx-auto px-6 sm:px-8">
        {/* Back Link */}
        <div className="mb-8 sm:mb-10">
          <Link
            href="/#work"
            className="inline-flex items-center gap-2 font-mono text-xs text-ink-muted hover:text-accent transition-colors py-1.5"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Selected Work</span>
          </Link>
        </div>

        {/* Header */}
        <header className="space-y-5 pb-10 border-b border-neutral-200">
          <div className="flex items-center gap-2 font-mono text-meta uppercase tracking-widest text-accent">
            <span>Case Study</span>
            <span className="text-neutral-300">/</span>
            <span>{frontmatter.index}</span>
          </div>

          <h1 className="text-h1 font-sans font-medium text-ink tracking-tight max-w-4xl">
            {frontmatter.title}
          </h1>

          <p className="text-body-lg text-ink-muted font-normal max-w-3xl leading-relaxed">
            {frontmatter.tagline}
          </p>

          {/* Metadata row */}
          <div className="pt-6 mt-6 border-t border-neutral-200/80 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-6 font-mono text-xs">
            <div className="lg:col-span-3">
              <div className="text-[11px] uppercase text-ink-muted mb-1">
                Project Scope
              </div>
              <div className="text-ink font-medium">{frontmatter.projectType}</div>
            </div>
            <div className="lg:col-span-3">
              <div className="text-[11px] uppercase text-ink-muted mb-1">
                Year &amp; Role
              </div>
              <div className="text-ink font-medium">
                {frontmatter.year} · {frontmatter.role}
              </div>
            </div>
            <div
              className={
                frontmatter.organization || frontmatter.repoUrl
                  ? "lg:col-span-3"
                  : "lg:col-span-6"
              }
            >
              <div className="text-[11px] uppercase text-ink-muted mb-1">
                Core Stack
              </div>
              <div className="flex flex-wrap gap-1.5 text-slate-700">
                {frontmatter.stack.map((item: string) => (
                  <span
                    key={item}
                    className="px-2 py-0.5 rounded bg-neutral-50 border border-neutral-200 text-[11px]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
            {(frontmatter.organization || frontmatter.repoUrl) && (
              <div className="lg:col-span-3">
                <div className="text-[11px] uppercase text-ink-muted mb-1">
                  {frontmatter.organization
                    ? "GitHub Organization"
                    : "Source Repository"}
                </div>
                <a
                  href={frontmatter.organization?.url ?? frontmatter.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-accent font-medium hover:underline break-all"
                >
                  <span>
                    {frontmatter.organization?.handle ??
                      frontmatter.repoLabel ??
                      "View on GitHub"}
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                </a>
              </div>
            )}
          </div>
        </header>

        {/* Hero Architecture Diagram */}
        <div className="my-10 sm:my-14">
          <div className="relative aspect-[16/9] w-full bg-white border border-neutral-200 rounded-xl overflow-hidden">
            {diagramId ? (
              <MermaidChart
                diagramId={diagramId}
                alt={frontmatter.heroMedia.alt}
              />
            ) : (
              <Image
                src={frontmatter.heroMedia.src}
                alt={frontmatter.heroMedia.alt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 1024px"
                className="object-contain"
              />
            )}
          </div>
          <div className="mt-3 font-mono text-xs text-ink-muted text-center">
            Figure 01 · {frontmatter.heroMedia.alt}
          </div>
        </div>

        {/* MDX Body */}
        <div className="max-w-3xl mx-auto space-y-2">{content}</div>

        {/* Next Project Link */}
        {nextProject && (
          <nav
            aria-label="Next case study"
            className="mt-20 pt-10 border-t border-neutral-200"
          >
            <div className="max-w-3xl mx-auto">
              <div className="font-mono text-meta uppercase tracking-widest text-ink-muted mb-4">
                Next Case Study ({nextProject.index})
              </div>
              <Link
                href={`/work/${nextProject.slug}`}
                className="group block p-6 sm:p-7 rounded-xl bg-neutral-50/70 border border-neutral-200 hover:border-neutral-300 hover:bg-white transition-all duration-200"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <div className="font-mono text-xs text-accent">
                      {nextProject.projectType}
                    </div>
                    <div className="text-xl sm:text-2xl font-sans font-semibold text-ink group-hover:text-accent transition-colors">
                      {nextProject.title}
                    </div>
                    <div className="text-sm text-ink-muted">
                      {nextProject.tagline}
                    </div>
                  </div>
                  <div className="inline-flex items-center gap-1.5 font-mono text-xs text-accent shrink-0">
                    <span>Read study</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 group-hover:translate-x-0.5 transition-transform"
                      aria-hidden="true"
                    />
                  </div>
                </div>
              </Link>
            </div>
          </nav>
        )}
      </div>
    </article>
  )
}
