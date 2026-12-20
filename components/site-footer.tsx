"use client"

import { ArrowUp, ArrowUpRight, Mail } from "lucide-react"
import { profile } from "@/content/profile"
import { education } from "@/content/education"
import { trackEvent } from "@/lib/analytics"

export function SiteFooter() {
  const currentYear = new Date().getFullYear()

  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  return (
    <footer className="border-t border-neutral-200 bg-neutral-50/60 text-ink">
      <div className="max-w-5xl mx-auto px-6 sm:px-8 py-12 sm:py-14">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-8 pb-10 border-b border-neutral-200/80">
          {/* Identity & Education */}
          <div className="space-y-2 max-w-md">
            <div className="text-base font-semibold tracking-tight text-ink">
              {profile.name}
            </div>
            <p className="text-sm text-ink-muted leading-relaxed">
              {education.school} · {education.field}
            </p>
            <p className="font-mono text-xs text-ink-muted">
              {profile.location} · {profile.timezone}
            </p>
          </div>

          {/* Direct Channels */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6 text-sm">
            <a
              href={`mailto:${profile.email}`}
              onClick={() =>
                trackEvent("outbound_click", {
                  destination: profile.email,
                  type: "email_footer",
                })
              }
              className="inline-flex items-center gap-2 min-h-[36px] text-ink-muted hover:text-accent transition-colors font-mono text-xs"
            >
              <Mail className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{profile.email}</span>
            </a>

            <div className="flex items-center gap-5">
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackEvent("outbound_click", {
                    destination: profile.github,
                    type: "github_footer",
                  })
                }
                className="inline-flex items-center gap-1 min-h-[36px] text-ink-muted hover:text-accent transition-colors font-mono text-xs"
              >
                <span>GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>

              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackEvent("outbound_click", {
                    destination: profile.linkedin,
                    type: "linkedin_footer",
                  })
                }
                className="inline-flex items-center gap-1 min-h-[36px] text-ink-muted hover:text-accent transition-colors font-mono text-xs"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* Baseline */}
        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 font-mono text-xs text-ink-muted">
          <span>© {currentYear} {profile.name}</span>
          <button
            type="button"
            onClick={handleBackToTop}
            className="inline-flex items-center gap-1.5 text-ink-muted hover:text-accent transition-colors cursor-pointer py-1"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  )
}
