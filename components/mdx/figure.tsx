import React from "react"
import Image from "next/image"
import { MermaidChart } from "@/components/diagrams/mermaid-chart"
import type { DiagramId } from "@/lib/diagrams/mermaid-registry"

interface FigureProps {
  src?: string
  diagramId?: DiagramId
  alt: string
  caption?: string
  aspectRatio?: "16/9" | "4/3" | "21/9"
}

export function Figure({
  src,
  diagramId,
  alt,
  caption,
  aspectRatio = "16/9",
}: FigureProps) {
  const isVideo = Boolean(src && (src.endsWith(".mp4") || src.endsWith(".webm")))

  const aspectClass =
    aspectRatio === "21/9"
      ? "aspect-[21/9]"
      : aspectRatio === "4/3"
      ? "aspect-[4/3]"
      : "aspect-[16/9]"

  return (
    <figure className="my-10 not-prose">
      <div
        className={`relative w-full ${
          diagramId ? "min-h-[280px] sm:min-h-[340px]" : aspectClass
        } bg-white border border-line rounded-media overflow-hidden`}
      >
        {diagramId ? (
          <MermaidChart diagramId={diagramId} alt={alt} />
        ) : isVideo && src ? (
          <video
            src={src}
            controls
            playsInline
            muted
            loop
            preload="none"
            aria-label={alt}
            className="w-full h-full object-cover"
          />
        ) : src ? (
          <Image
            src={src}
            alt={alt}
            fill
            sizes="(max-width: 1024px) 100vw, 960px"
            className="object-contain"
          />
        ) : null}
      </div>
      {caption && (
        <figcaption className="mt-3 font-mono text-xs text-ink-muted text-center tracking-normal">
          Figure · {caption}
        </figcaption>
      )}
    </figure>
  )
}
