import { describe, it } from "node:test"
import assert from "node:assert/strict"
import {
  MERMAID_THEME_CONFIG,
  getMermaidDiagram,
  normalizeMermaidSvg,
  type DiagramId,
} from "./mermaid-registry"

const EXPECTED_IDS: DiagramId[] = [
  "autonomous-perception",
  "autonomous-perception-uncertainty",
  "brin-vehicle-dashboard",
  "brin-waypoint-sequence",
  "simpul",
  "simpul-escrow-rag",
  "runa",
  "runa-keystore-lifecycle",
  "archive-water-aiot",
  "archive-svings",
  "archive-tunnelink",
  "archive-catat-uang",
  "archive-wotic",
  "archive-stuntguard",
]

describe("MERMAID_DIAGRAMS registry", () => {
  it("contains valid Mermaid syntax entries for every case study and archive project", () => {
    for (const id of EXPECTED_IDS) {
      const entry = getMermaidDiagram(id)
      assert.equal(entry.id, id)
      assert.ok(entry.title.length > 0, `${id} should have a title`)
      assert.match(
        entry.chart.trim(),
        /^(flowchart\s+(LR|TD)|sequenceDiagram)/,
        `${id} should start with a valid Mermaid diagram header`
      )
    }
  })

  it("uses pure SVG text labels (htmlLabels: false) and antiscript security mode", () => {
    assert.equal(MERMAID_THEME_CONFIG.securityLevel, "antiscript")
    assert.equal(MERMAID_THEME_CONFIG.flowchart.htmlLabels, false)
    assert.equal(MERMAID_THEME_CONFIG.theme, "base")
  })
})

describe("normalizeMermaidSvg", () => {
  it("strips rigid dimensions and enforces responsive viewBox scaling", () => {
    const raw = `<svg id="m1" width="900" height="400" style="max-width: 900px;" viewBox="0 0 900 400"><g /></svg>`
    const normalized = normalizeMermaidSvg(raw)

    assert.match(normalized, /viewBox="0 0 900 400"/)
    assert.match(normalized, /width="100%"/)
    assert.match(normalized, /height="100%"/)
    assert.match(normalized, /preserveAspectRatio="xMidYMid meet"/)
    assert.doesNotMatch(normalized, /max-width:\s*900px/)
  })
})
