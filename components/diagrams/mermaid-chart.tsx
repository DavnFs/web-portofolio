"use client"

import { useEffect, useId, useState } from "react"
import {
  MERMAID_THEME_CONFIG,
  getMermaidDiagram,
  normalizeMermaidSvg,
  type DiagramId,
} from "@/lib/diagrams/mermaid-registry"

interface MermaidChartProps {
  diagramId: DiagramId
  alt?: string
  className?: string
  compact?: boolean
}

const svgCache = new Map<string, string>()
let mermaidInitialized = false
let renderQueue: Promise<void> = Promise.resolve()

async function renderDiagramQueued(
  diagramId: DiagramId,
  chart: string,
  uniqueKey: string
): Promise<string> {
  const cached = svgCache.get(diagramId)
  if (cached) return cached

  let resolvedSvg = ""

  renderQueue = renderQueue.then(async () => {
    const again = svgCache.get(diagramId)
    if (again) {
      resolvedSvg = again
      return
    }

    const mermaid = (await import("mermaid")).default
    if (!mermaidInitialized) {
      mermaid.initialize(MERMAID_THEME_CONFIG)
      mermaidInitialized = true
    }

    const safeId = `mmd-${diagramId.replace(/[^a-z0-9]/gi, "")}-${uniqueKey.replace(/[^a-z0-9]/gi, "")}`
    const { svg } = await mermaid.render(safeId, chart)
    const normalized = normalizeMermaidSvg(svg)
    svgCache.set(diagramId, normalized)
    resolvedSvg = normalized
  })

  await renderQueue
  return resolvedSvg
}

export function MermaidChart({
  diagramId,
  alt,
  className = "",
  compact = false,
}: MermaidChartProps) {
  const entry = getMermaidDiagram(diagramId)
  const uniqueKey = useId()
  const [svg, setSvg] = useState<string | null>(() => svgCache.get(diagramId) ?? null)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    let active = true
    const cached = svgCache.get(diagramId)
    if (cached) {
      setSvg(cached)
      setFailed(false)
      return
    }

    setFailed(false)
    renderDiagramQueued(diagramId, entry.chart, uniqueKey)
      .then((rendered) => {
        if (active) {
          setSvg(rendered)
        }
      })
      .catch(() => {
        if (active) {
          setFailed(true)
        }
      })

    return () => {
      active = false
    }
  }, [diagramId, entry.chart, uniqueKey])

  const status = failed ? "error" : svg ? "rendered" : "loading"

  return (
    <div
      role="img"
      aria-label={alt ?? entry.title}
      data-testid="mermaid-chart"
      data-diagram-id={diagramId}
      data-mermaid-status={status}
      className={`mermaid-diagram-surface w-full h-full flex items-center justify-center bg-white ${
        compact ? "p-3 sm:p-4" : "p-5 sm:p-8"
      } ${className}`}
    >
      {svg ? (
        <div
          className="w-full h-full flex items-center justify-center [&>svg]:w-full [&>svg]:h-full"
          dangerouslySetInnerHTML={{ __html: svg }}
        />
      ) : failed ? (
        <div className="w-full text-center font-mono text-xs text-ink-muted px-4">
          {entry.title}
        </div>
      ) : (
        <div className="w-full h-full flex items-center justify-center">
          <span className="font-mono text-[11px] text-ink-muted/70">
            {entry.title}
          </span>
        </div>
      )}
    </div>
  )
}
