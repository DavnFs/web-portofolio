import type React from "react"
import "./globals.css"
import type { Metadata, Viewport } from "next"
import { Instrument_Sans, JetBrains_Mono } from "next/font/google"
import { Navigation } from "@/components/navigation"
import { SiteFooter } from "@/components/site-footer"
import { AnalyticsScript } from "@/components/analytics-script"
import { profile } from "@/content/profile"

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sans",
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-mono",
})

export const metadata: Metadata = {
  title: {
    default: "Davin Fausta Supriyadi — Mobile Developer & Applied AI Engineer",
    template: `%s — ${profile.name}`,
  },
  description:
    "Personal engineering portfolio of Davin Fausta Supriyadi (dsupriyadi.my.id). Software Engineer Intern at PT. BPR Arto Moro and Computer Engineering graduate from Politeknik Negeri Semarang building Flutter apps, backend services, ROS1 telemetry, and Edge AI.",
  authors: [{ name: profile.name, url: profile.github }],
  creator: profile.name,
  keywords: [
    "Davin Fausta Supriyadi",
    "Davin Supriyadi",
    "DavnFs",
    "dsupriyadi.my.id",
    "Software Engineer Semarang",
    "Politeknik Negeri Semarang",
    "Laravel",
    "React",
    "TypeScript",
    "Go",
    "Flutter",
    "Applied Computer Vision",
    "YOLOv11",
    "Jetson Orin NX",
    "ROS1 Noetic",
  ],
  metadataBase: new URL("https://dsupriyadi.my.id"),
  alternates: {
    canonical: "https://dsupriyadi.my.id",
  },
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/favicon.ico", sizes: "32x32" },
      { url: "/icon.png", sizes: "32x32", type: "image/png" },
    ],
    apple: [{ url: "/apple-icon.svg", type: "image/svg+xml" }],
  },
  openGraph: {
    title: "Davin Fausta Supriyadi — Full-Stack, Mobile & Edge AI Engineer",
    description:
      "Building deterministic software from edge sensors to enterprise systems. Full-Stack Web, Flutter Mobile, Go services, and Edge AI.",
    url: "https://dsupriyadi.my.id",
    siteName: "Davin Fausta Supriyadi Portfolio",
    locale: "en_US",
    type: "profile",
    images: [
      {
        url: "https://dsupriyadi.my.id/images/work/perception-hero.png",
        width: 1200,
        height: 630,
        alt: "Davin Fausta Supriyadi — Engineering Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Davin Fausta Supriyadi — Software Engineer",
    description:
      "Building deterministic software from edge sensors to enterprise systems.",
    images: ["https://dsupriyadi.my.id/images/work/perception-hero.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#FFFFFF",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${instrumentSans.variable} ${jetbrainsMono.variable}`}>
      <body className="min-h-screen bg-bg text-ink font-sans antialiased overflow-x-clip selection:bg-accent selection:text-white flex flex-col">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-ink focus:text-white focus:rounded-md focus:shadow-md focus:font-mono focus:text-xs uppercase tracking-wider"
        >
          Skip to main content
        </a>
        <Navigation />
        <main id="main-content" tabIndex={-1} className="flex-1 outline-none">
          {children}
        </main>
        <SiteFooter />
        <AnalyticsScript />
      </body>
    </html>
  )
}
