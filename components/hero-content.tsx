"use client"

import { ArrowDown, ArrowRight, ArrowUpRight, MapPin } from "lucide-react"
import { profile } from "@/content/profile"
import { trackEvent } from "@/lib/analytics"

export default function HeroContent() {
  return (
    <section
      aria-label="Introduction"
      className="relative z-20 flex min-h-[calc(100dvh-4rem)] flex-col items-center justify-center px-6 py-14 sm:py-16"
    >
      <div className="w-full max-w-3xl text-center">
        {/* Location & Availability Pill */}
        <div className="mb-6 inline-flex flex-wrap items-center justify-center gap-2 rounded-full border border-neutral-200/90 bg-white/80 px-3.5 py-1.5 backdrop-blur-sm font-mono text-[11px] text-slate-700">
          <span className="inline-flex items-center gap-1.5 text-ink-muted">
            <MapPin className="h-3 w-3 shrink-0" aria-hidden="true" />
            <span>
              {profile.location} · {profile.timezone}
            </span>
          </span>
          <span aria-hidden="true" className="text-neutral-300">
            |
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span
              className="h-1.5 w-1.5 rounded-full bg-emerald-600 shrink-0"
              aria-hidden="true"
            />
            <span>{profile.availability}</span>
          </span>
        </div>

        <h1 className="hero-title text-4xl sm:text-5xl md:text-6xl leading-tight tracking-tight font-light text-ink">
          <span className="font-editorial-italic font-normal">Hi, I&apos;m</span>{" "}
          <span className="block font-editorial-italic font-normal tracking-tight">
            Davin Supriyadi
          </span>
        </h1>

        <ul className="hero-pills mt-6 flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-sm md:text-base font-medium text-slate-700">
          {["Mobile Development", "AI/ML & Automation", "Applied Computer Vision"].map(
            (area, index) => (
              <li key={area} className="flex items-center gap-3">
                {index > 0 && (
                  <span aria-hidden="true" className="text-slate-400">
                    ·
                  </span>
                )}
                {area}
              </li>
            )
          )}
        </ul>

        <p className="hero-bio mx-auto mt-6 max-w-2xl text-sm md:text-base leading-relaxed text-ink-muted">
          Software Engineer Intern at PT. BPR Arto Moro Semarang. I build Flutter
          applications, full-stack web &amp; Go backend services, and applied AI/ML
          systems on edge hardware.
        </p>

        {/* Primary & Secondary CTAs */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <a
            href="#work"
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-lg bg-ink text-white text-sm font-medium hover:bg-slate-800 transition-colors"
          >
            <span>View Selected Work</span>
            <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </a>

          <a
            href="#contact"
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-lg border border-neutral-200/90 bg-white/85 backdrop-blur-sm text-ink text-sm font-medium hover:border-neutral-300 hover:bg-white transition-colors"
          >
            <span>Get in Touch</span>
          </a>
        </div>

        {/* Social Links */}
        <div className="mt-4 flex items-center justify-center gap-4 font-mono text-xs text-ink-muted">
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              trackEvent("outbound_click", {
                destination: profile.github,
                type: "github_hero",
              })
            }
            className="inline-flex items-center gap-1 min-h-[36px] px-2 hover:text-accent transition-colors"
          >
            <span>GitHub</span>
            <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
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
                type: "linkedin_hero",
              })
            }
            className="inline-flex items-center gap-1 min-h-[36px] px-2 hover:text-accent transition-colors"
          >
            <span>LinkedIn</span>
            <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Subtle Scroll Cue */}
      <a
        href="#experience"
        aria-label="Scroll to experience section"
        className="mt-10 sm:mt-14 inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-widest text-ink-muted hover:text-accent transition-colors py-1"
      >
        <span>Scroll</span>
        <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
      </a>
    </section>
  )
}
