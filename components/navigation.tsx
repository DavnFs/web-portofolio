"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useState, useCallback } from "react"
import { Menu, X, ArrowUpRight } from "lucide-react"
import { profile } from "@/content/profile"

const NAV_LINKS = [
  { label: "Experience", id: "experience", href: "/#experience" },
  { label: "Work", id: "work", href: "/#work" },
  { label: "Stack", id: "stack", href: "/#stack" },
  { label: "Contact", id: "contact", href: "/#contact" },
] as const

export function Navigation() {
  const pathname = usePathname()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeSection, setActiveSection] = useState<string | null>(null)

  const closeMenu = useCallback(() => setMobileOpen(false), [])

  // Close mobile drawer on route change
  useEffect(() => {
    setMobileOpen(false)
  }, [pathname])

  // Track active section on home page for subtle link highlight
  useEffect(() => {
    if (pathname !== "/") {
      setActiveSection(null)
      return
    }

    const sectionIds = NAV_LINKS.map((item) => item.id)
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el))

    if (elements.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id)
        }
      },
      {
        rootMargin: "-20% 0px -65% 0px",
        threshold: 0,
      }
    )

    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [pathname])

  // Escape key & scroll lock for mobile drawer
  useEffect(() => {
    if (!mobileOpen) return

    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false)
      }
    }

    window.addEventListener("keydown", onKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener("keydown", onKeyDown)
    }
  }, [mobileOpen])

  const handleAnchorClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    id: string
  ) => {
    setMobileOpen(false)
    if (pathname === "/") {
      const target = document.getElementById(id)
      if (target) {
        e.preventDefault()
        target.scrollIntoView({ behavior: "smooth", block: "start" })
        window.history.replaceState(null, "", `#${id}`)
        setActiveSection(id)
      }
    }
  }

  return (
    <>
      <header
        data-testid="site-topbar"
        className="sticky top-0 z-50 w-full backdrop-blur-md bg-white/80 border-b border-neutral-200/70"
      >
        <div className="max-w-5xl mx-auto px-6 sm:px-8 h-16 flex items-center justify-between gap-6">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-[15px] font-semibold tracking-tight text-ink hover:text-accent transition-colors whitespace-nowrap shrink-0 rounded-sm py-1"
          >
            <span>{profile.shortName}</span>
            <span className="hidden sm:inline font-mono text-[11px] font-normal text-ink-muted">
              / dsupriyadi.my.id
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7"
          >
            {NAV_LINKS.map((item) => {
              const isActive =
                (pathname === "/" && activeSection === item.id) ||
                (item.id === "work" && pathname.startsWith("/work")) ||
                (item.id === "contact" && pathname === "/contact")

              return (
                <Link
                  key={item.id}
                  href={item.href}
                  onClick={(e) => handleAnchorClick(e, item.id)}
                  className={`relative py-2 text-sm transition-colors whitespace-nowrap ${
                    isActive
                      ? "text-accent font-medium"
                      : "text-ink-muted hover:text-ink"
                  }`}
                >
                  {item.label}
                </Link>
              )
            })}
            <Link
              href="/about"
              className={`relative py-2 text-sm transition-colors whitespace-nowrap ${
                pathname === "/about"
                  ? "text-accent font-medium"
                  : "text-ink-muted hover:text-ink"
              }`}
            >
              About
            </Link>
          </nav>

          {/* Mobile Drawer Trigger */}
          <button
            type="button"
            onClick={() => setMobileOpen((open) => !open)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="md:hidden inline-flex h-11 w-11 -mr-2 items-center justify-center rounded-lg border border-transparent text-ink hover:bg-neutral-100 hover:border-neutral-200 transition-colors cursor-pointer"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 md:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          id="mobile-navigation-drawer"
        >
          <button
            type="button"
            aria-label="Close navigation menu"
            onClick={closeMenu}
            className="fixed inset-0 bg-slate-950/25 backdrop-blur-[2px] transition-opacity"
          />

          <div className="fixed inset-y-0 right-0 z-10 w-full max-w-xs bg-white border-l border-neutral-200 shadow-lg flex flex-col justify-between">
            <div>
              <div className="h-16 px-6 flex items-center justify-between border-b border-neutral-200/80">
                <span className="font-mono text-xs uppercase tracking-wider text-ink-muted">
                  Navigation
                </span>
                <button
                  type="button"
                  onClick={closeMenu}
                  aria-label="Close navigation menu"
                  className="inline-flex h-11 w-11 -mr-2 items-center justify-center rounded-lg text-ink hover:bg-neutral-100 transition-colors cursor-pointer"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <nav aria-label="Mobile links" className="px-4 py-4 flex flex-col gap-1">
                {NAV_LINKS.map((item, index) => (
                  <Link
                    key={item.id}
                    href={item.href}
                    onClick={(e) => handleAnchorClick(e, item.id)}
                    className="flex items-center justify-between min-h-[44px] px-3 py-2.5 rounded-lg text-base font-medium text-ink hover:bg-neutral-50 hover:text-accent transition-colors"
                  >
                    <span>{item.label}</span>
                    <span className="font-mono text-xs text-ink-muted">
                      0{index + 1}
                    </span>
                  </Link>
                ))}

                <div className="my-3 border-t border-neutral-200/80" />

                <Link
                  href="/work"
                  onClick={closeMenu}
                  className="flex items-center justify-between min-h-[44px] px-3 py-2.5 rounded-lg text-sm text-ink-muted hover:bg-neutral-50 hover:text-ink transition-colors"
                >
                  <span>Full Work &amp; Archive</span>
                  <span aria-hidden="true">→</span>
                </Link>
                <Link
                  href="/about"
                  onClick={closeMenu}
                  className="flex items-center justify-between min-h-[44px] px-3 py-2.5 rounded-lg text-sm text-ink-muted hover:bg-neutral-50 hover:text-ink transition-colors"
                >
                  <span>Background &amp; Credentials</span>
                  <span aria-hidden="true">→</span>
                </Link>
              </nav>
            </div>

            <div className="p-6 border-t border-neutral-200/80 bg-neutral-50/70 space-y-3">
              <div className="font-mono text-[11px] text-ink-muted">
                {profile.location} · {profile.timezone}
              </div>
              <div className="flex items-center gap-4 text-xs font-mono">
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-ink hover:text-accent transition-colors py-1"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-ink hover:text-accent transition-colors py-1"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
