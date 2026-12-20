import { describe, it } from "node:test"
import assert from "node:assert/strict"
import {
  EDITORIAL_EASE,
  getCaseStudyItemMotion,
  resolveCaseStudyRepoLink,
} from "./work-list-motion"

describe("getCaseStudyItemMotion", () => {
  it("returns subtle slide-up and fade-in values for standard motion", () => {
    const first = getCaseStudyItemMotion(0, false)
    assert.deepEqual(first.initial, { opacity: 0, y: 22 })
    assert.deepEqual(first.whileInView, { opacity: 1, y: 0 })
    assert.deepEqual(first.viewport, { once: true, amount: 0.15 })
    assert.equal(first.transition.duration, 0.55)
    assert.equal(first.transition.delay, 0)
    assert.deepEqual(first.transition.ease, EDITORIAL_EASE)
  })

  it("caps stagger delay across list items", () => {
    const second = getCaseStudyItemMotion(1, false)
    const fourth = getCaseStudyItemMotion(3, false)
    const tenth = getCaseStudyItemMotion(9, false)

    assert.equal(second.transition.delay, 0.06)
    assert.equal(fourth.transition.delay, 0.18)
    assert.equal(tenth.transition.delay, 0.18)
  })

  it("renders immediately visible without vertical travel when reduced motion is enabled", () => {
    const reduced = getCaseStudyItemMotion(2, true)
    assert.deepEqual(reduced.initial, { opacity: 1, y: 0 })
    assert.deepEqual(reduced.whileInView, { opacity: 1, y: 0 })
    assert.equal(reduced.transition.delay, 0)
    assert.ok(reduced.transition.duration <= 0.02)
  })
})

describe("resolveCaseStudyRepoLink", () => {
  it("prioritizes GitHub organization metadata for Simpul Marketplace", () => {
    const link = resolveCaseStudyRepoLink({
      repoUrl: "https://github.com/Simpul-Platform-Wedding-UMKM",
      repoLabel: "Simpul-Platform-Wedding-UMKM",
      organization: {
        name: "[Simpul] Platform Wedding UMKM",
        handle: "Simpul-Platform-Wedding-UMKM",
        url: "https://github.com/Simpul-Platform-Wedding-UMKM",
      },
    })

    assert.deepEqual(link, {
      href: "https://github.com/Simpul-Platform-Wedding-UMKM",
      label: "Simpul-Platform-Wedding-UMKM",
      kind: "organization",
    })
  })

  it("falls back to repository metadata when no organization is provided", () => {
    const link = resolveCaseStudyRepoLink({
      repoUrl: "https://github.com/DavnFs/Runa",
    })

    assert.deepEqual(link, {
      href: "https://github.com/DavnFs/Runa",
      label: "GitHub Repo",
      kind: "repository",
    })
  })

  it("returns null when no repository or organization link exists", () => {
    assert.equal(resolveCaseStudyRepoLink({}), null)
  })
})
