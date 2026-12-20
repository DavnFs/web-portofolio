import type React from "react"
import { StatBlock, Stat } from "./stat-block"
import { Figure } from "./figure"
import { Steps, Step } from "./steps"
import { Callout } from "./callout"

export const mdxComponents = {
  StatBlock,
  Stat,
  Figure,
  Steps,
  Step,
  Callout,
  h2: (props: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h2
      className="mt-12 mb-4 text-xl sm:text-2xl font-semibold tracking-tight text-ink scroll-mt-24"
      {...props}
    />
  ),
  h3: (props: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h3
      className="mt-8 mb-3 text-lg font-semibold tracking-tight text-ink scroll-mt-24"
      {...props}
    />
  ),
  p: (props: React.HTMLAttributes<HTMLParagraphElement>) => (
    <p
      className="my-4 text-[15px] sm:text-base text-slate-700 leading-relaxed"
      {...props}
    />
  ),
  ul: (props: React.HTMLAttributes<HTMLUListElement>) => (
    <ul
      className="my-4 list-disc pl-5 space-y-2 text-[15px] sm:text-base text-slate-700 leading-relaxed"
      {...props}
    />
  ),
  ol: (props: React.HTMLAttributes<HTMLOListElement>) => (
    <ol
      className="my-4 list-decimal pl-5 space-y-2 text-[15px] sm:text-base text-slate-700 leading-relaxed"
      {...props}
    />
  ),
  li: (props: React.HTMLAttributes<HTMLLIElement>) => (
    <li className="leading-relaxed" {...props} />
  ),
  strong: (props: React.HTMLAttributes<HTMLElement>) => (
    <strong className="font-semibold text-ink" {...props} />
  ),
  code: (props: React.HTMLAttributes<HTMLElement>) => (
    <code
      className="font-mono text-[0.875em] px-1.5 py-0.5 rounded bg-neutral-100 border border-neutral-200/80 text-ink"
      {...props}
    />
  ),
  a: (props: React.AnchorHTMLAttributes<HTMLAnchorElement>) => (
    <a
      className="text-accent underline underline-offset-4 hover:text-blue-700 transition-colors"
      {...props}
    />
  ),
  blockquote: (props: React.HTMLAttributes<HTMLQuoteElement>) => (
    <blockquote
      className="my-6 border-l-2 border-accent pl-4 font-editorial-italic text-ink"
      {...props}
    />
  ),
}
