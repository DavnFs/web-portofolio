"use client"

import type React from "react"
import { isReducedMotion } from "@/lib/motion/reduced-motion"

export function stopSmoothScroll() {
  // No-op: native scrolling is used without scroll-jacking.
}

export function startSmoothScroll() {
  // No-op: native scrolling is used without scroll-jacking.
}

export function smoothScrollTo(
  target: string | number | HTMLElement,
  options?: { offset?: number; duration?: number; immediate?: boolean }
) {
  if (typeof window === "undefined") return

  const behavior: ScrollBehavior =
    options?.immediate || isReducedMotion() ? "auto" : "smooth"

  if (typeof target === "number") {
    window.scrollTo({ top: target, behavior })
    return
  }

  const el =
    typeof target === "string"
      ? document.getElementById(target.replace(/^#/, ""))
      : target

  if (el) {
    const top =
      el.getBoundingClientRect().top + window.scrollY + (options?.offset ?? -80)
    window.scrollTo({ top: Math.max(0, top), behavior })
  }
}

export function SmoothScroll({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
