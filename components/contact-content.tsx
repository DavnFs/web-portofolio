"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowLeft, ArrowUpRight, Check, Copy, Mail } from "lucide-react"
import { profile } from "@/content/profile"
import { trackEvent } from "@/lib/analytics"

export function ContactContent() {
  const [copied, setCopied] = useState(false)

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      trackEvent("outbound_click", {
        destination: profile.email,
        type: "email_page",
      })
      setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }

  return (
    <div className="bg-white pt-12 pb-20 sm:pt-16 sm:pb-24">
      <div className="max-w-5xl mx-auto px-6 sm:px-8 space-y-12">
        <header className="pb-10 border-b border-neutral-200 space-y-4">
          <span className="font-mono text-meta uppercase tracking-widest text-ink-muted">
            Contact / Direct Channels
          </span>
          <h1 className="text-h1 font-sans font-medium tracking-tight text-ink">
            Let&apos;s build{" "}
            <em className="font-editorial-italic font-normal text-accent">
              reliable
            </em>{" "}
            software together.
          </h1>
          <p className="text-body-lg text-ink-muted max-w-2xl leading-relaxed">
            Open to software engineering roles across full-stack web, Flutter mobile,
            Go backend services, and Edge AI. Based in {profile.location} (
            {profile.timezone}); available for hybrid or remote collaboration.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* Email Card */}
          <div className="md:col-span-7 rounded-xl border border-neutral-200 bg-neutral-50/60 p-6 sm:p-8 space-y-4">
            <span className="font-mono text-xs uppercase tracking-wider text-ink-muted block">
              Direct Email
            </span>
            <a
              href={`mailto:${profile.email}`}
              onClick={() =>
                trackEvent("outbound_click", {
                  destination: profile.email,
                  type: "email_page",
                })
              }
              className="text-lg sm:text-2xl font-mono font-medium text-ink hover:text-accent transition-colors block break-all"
            >
              {profile.email}
            </a>
            <div className="pt-2 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-live="polite"
                className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-lg bg-ink text-white text-xs font-medium hover:bg-slate-800 transition-colors cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copied to clipboard</span>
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
                className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-lg border border-neutral-200 bg-white text-ink text-xs font-medium hover:border-neutral-300 hover:bg-neutral-50 transition-colors"
              >
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Open Mail App</span>
              </a>
            </div>
          </div>

          {/* Profiles Column */}
          <div className="md:col-span-5 flex flex-col gap-4">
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
              className="group rounded-xl border border-neutral-200 bg-white p-5 space-y-2 hover:border-neutral-300 hover:shadow-sm transition-all duration-200"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs uppercase text-ink-muted">
                  Code Host
                </span>
                <ArrowUpRight
                  className="h-4 w-4 text-accent group-hover:translate-x-0.5 transition-transform"
                  aria-hidden="true"
                />
              </div>
              <div className="text-base font-semibold text-ink group-hover:text-accent transition-colors">
                GitHub
              </div>
              <p className="text-xs text-ink-muted font-mono truncate">
                {profile.github.replace("https://", "")}
              </p>
            </a>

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
              className="group rounded-xl border border-neutral-200 bg-white p-5 space-y-2 hover:border-neutral-300 hover:shadow-sm transition-all duration-200"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs uppercase text-ink-muted">
                  Professional
                </span>
                <ArrowUpRight
                  className="h-4 w-4 text-accent group-hover:translate-x-0.5 transition-transform"
                  aria-hidden="true"
                />
              </div>
              <div className="text-base font-semibold text-ink group-hover:text-accent transition-colors">
                LinkedIn
              </div>
              <p className="text-xs text-ink-muted font-mono truncate">
                {profile.linkedin.replace("https://", "")}
              </p>
            </a>
          </div>
        </div>

        <div className="pt-8 border-t border-neutral-200">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 font-mono text-xs text-ink-muted hover:text-accent transition-colors py-1"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Return to Home</span>
          </Link>
        </div>
      </div>
    </div>
  )
}
