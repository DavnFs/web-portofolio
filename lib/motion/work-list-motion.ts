export const EDITORIAL_EASE: readonly [number, number, number, number] = [0.22, 1, 0.36, 1]

export interface CaseStudyMotionConfig {
  initial: { opacity: number; y: number }
  whileInView: { opacity: number; y: number }
  viewport: { once: true; amount: number }
  transition: {
    duration: number
    delay: number
    ease: readonly [number, number, number, number]
  }
}

export interface RepoLinkInfo {
  href: string
  label: string
  kind: "organization" | "repository"
}

/**
 * Computes subtle slide-up and fade-in Framer Motion props for a featured
 * case study item on the /work index page.
 */
export function getCaseStudyItemMotion(
  index: number,
  prefersReducedMotion: boolean
): CaseStudyMotionConfig {
  if (prefersReducedMotion) {
    return {
      initial: { opacity: 1, y: 0 },
      whileInView: { opacity: 1, y: 0 },
      viewport: { once: true, amount: 0.15 },
      transition: {
        duration: 0.01,
        delay: 0,
        ease: EDITORIAL_EASE,
      },
    }
  }

  const clampedIndex = Math.min(Math.max(0, Math.floor(index)), 3)

  return {
    initial: { opacity: 0, y: 22 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.15 },
    transition: {
      duration: 0.55,
      delay: Number((clampedIndex * 0.06).toFixed(2)),
      ease: EDITORIAL_EASE,
    },
  }
}

/**
 * Resolves the display metadata for an external GitHub organization or
 * repository link attached to a case study.
 */
export function resolveCaseStudyRepoLink(study: {
  repoUrl?: string
  repoLabel?: string
  organization?: {
    name: string
    handle: string
    url: string
  }
}): RepoLinkInfo | null {
  if (study.organization?.url) {
    return {
      href: study.organization.url,
      label: study.organization.handle,
      kind: "organization",
    }
  }

  if (study.repoUrl) {
    return {
      href: study.repoUrl,
      label: study.repoLabel ?? "GitHub Repo",
      kind: "repository",
    }
  }

  return null
}
