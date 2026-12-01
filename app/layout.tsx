import type React from "react"
import type { Metadata } from "next"
import { Space_Grotesk } from "next/font/google"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import { Suspense } from "react"
import { Providers } from "@/components/Providers"
import { ALL_THEME_IDS, DEFAULT_THEME, THEME_STORAGE_KEY } from "@/lib/cubify-themes"
import { CONTEXT7_SEARCH_DESCRIPTION, CONTEXT7_SITE_KEY } from "@/lib/context7"
import "./globals.css"

/** Site display face — cinematic tech (replaces Syne site-wide). */
const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
  weight: ["500", "600", "700"],
})

export const metadata: Metadata = {
  metadataBase: new URL("https://cubify.in"),
  title: "Cubify - WCA Stats Analyzer",
  description:
    "Analyze your speedcubing statistics and see where you rank nationally, continentally, and worldwide.",
  other: {
    "context7-site-verification": CONTEXT7_SITE_KEY,
  },
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
    shortcut: "/favicon.svg",
    apple: "/favicon.svg",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`dark ${GeistSans.variable} ${GeistMono.variable} ${spaceGrotesk.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var t=localStorage.getItem(${JSON.stringify(
              THEME_STORAGE_KEY,
            )});var ok=${JSON.stringify(
              ALL_THEME_IDS,
            )}.includes(t);document.documentElement.dataset.cubifyTheme=ok?t:${JSON.stringify(
              DEFAULT_THEME,
            )}}catch(e){document.documentElement.dataset.cubifyTheme=${JSON.stringify(
              DEFAULT_THEME,
            )}}`,
          }}
        />
      </head>
      {/* suppressHydrationWarning: browser extensions inject attrs (e.g. cz-shortcut-listen) */}
      <body className={`${GeistSans.className} antialiased`} suppressHydrationWarning>
        <blockquote data-context7-ask="true" aria-hidden="true" className="sr-only">
          <h2>Search</h2>
          <p>Page index: https://cubify.in/llms.txt. Add .md to any page URL for its Markdown.</p>
          <p>{CONTEXT7_SEARCH_DESCRIPTION}</p>
        </blockquote>
        <Providers>
          <Suspense fallback={null}>{children}</Suspense>
        </Providers>
        {/* Vercel Web Analytics — production page views (enable in Vercel → Analytics) */}
        <Analytics />
      </body>
    </html>
  )
}
