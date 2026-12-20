"use client"

import { useState } from "react"
import { ArrowUpRight, Check, Copy, Mail } from "lucide-react"
import { profile } from "@/content/profile"
import { trackEvent } from "@/lib/analytics"

export function ContactTeaser() {
  const [copied, setCopied] = useState(false)

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      trackEvent("outbound_click", {
        destination: profile.email,
        type: "email_copy",
      })
      setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }

  return (
    <section
      id="contact"
      aria-label="Direct contact"
      className="bg-white"
    >
      <div className="max-w-5xl mx-auto px-6 sm:px-8 py-16 sm:py-24">
        <div className="rounded-xl border border-neutral-200 bg-neutral-50/60 p-6 sm:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 space-y-3">
              <div className="font-mono text-meta uppercase tracking-widest text-ink-muted">
                04 / Contact
              </div>
              <h2 className="text-h2 font-sans font-medium tracking-tight text-ink">
                Let&apos;s build{" "}
                <em className="font-editorial-italic font-normal text-accent">
                  reliable
                </em>{" "}
                software together.
              </h2>
              <p className="text-sm sm:text-base text-ink-muted leading-relaxed max-w-xl">
                Open to software engineering opportunities across full-stack web,
                Flutter mobile, Go backend services, and applied Edge AI. Based in{" "}
                {profile.location} ({profile.timezone}); open to hybrid or remote teams.
              </p>
            </div>

            <div className="lg:col-span-5 space-y-4">
              <div className="rounded-lg border border-neutral-200 bg-white p-4 space-y-3">
                <div className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                  Direct Email
                </div>
                <a
                  href={`mailto:${profile.email}`}
                  onClick={() =>
                    trackEvent("outbound_click", {
                      destination: profile.email,
                      type: "email_direct",
                    })
                  }
                  className="block font-mono text-sm sm:text-base font-medium text-ink hover:text-accent transition-colors break-all"
                >
                  {profile.email}
                </a>

                <div className="flex flex-wrap gap-2 pt-1">
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-live="polite"
                    className="inline-flex items-center justify-center gap-1.5 min-h-[42px] px-4 py-2 rounded-lg bg-ink text-white text-xs font-medium hover:bg-slate-800 transition-colors cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copy Email</span>
                      </>
                    )}
                  </button>

                  <a
                    href={`mailto:${profile.email}`}
                    className="inline-flex items-center justify-center gap-1.5 min-h-[42px] px-4 py-2 rounded-lg border border-neutral-200 bg-white text-ink text-xs font-medium hover:border-neutral-300 hover:bg-neutral-50 transition-colors"
                  >
                    <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Open Mail</span>
                  </a>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4 px-1 font-mono text-xs text-ink-muted">
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackEvent("outbound_click", {
                      destination: profile.github,
                      type: "github_contact",
                    })
                  }
                  className="inline-flex items-center gap-1 min-h-[36px] hover:text-accent transition-colors"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <span aria-hidden="true" className="text-neutral-300">
                  ·
                </span>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackEvent("outbound_click", {
                      destination: profile.linkedin,
                      type: "linkedin_contact",
                    })
                  }
                  className="inline-flex items-center gap-1 min-h-[36px] hover:text-accent transition-colors"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
