import type { Metadata, Viewport } from "next"
import Script from "next/script"
import localFont from "next/font/local"
import { Inter } from "next/font/google"
import "./globals.css"
import { Providers } from "@/components/providers"
import { SITE, shareMetadata } from "@/lib/seo"

// Allo (SIL OFL 1.1, github.com/joshpuckett/allo): variable weight, roundness fixed at 50.
const allo = localFont({
  src: "./fonts/AlloVariableFriendly.woff2",
  variable: "--font-allo",
  weight: "100 900",
  display: "swap",
  // No generated Arial fallback: it covers Cyrillic and Greek and would shadow Inter below.
  adjustFontFallback: false,
})

// Allo has no Cyrillic or Greek: Inter fills those in (only fetched when such text is on the page).
const interFallback = Inter({
  variable: "--font-inter-fallback",
  subsets: ["cyrillic", "greek"],
  preload: false,
})

const rootShare = shareMetadata({ title: "Bundel: all your links, one page", description: SITE.description, path: "/", imageAlt: "Bundel: all your links, one page" })

export const metadata: Metadata = {
  title: "Bundel: all your links, one page",
  description: SITE.description,
  keywords: ["link in bio", "link list", "share links", "wishlist", "travel planning", "bookmarks", "MCP", "Claude", "ChatGPT"],
  authors: [{ name: "Bundel" }],
  applicationName: "Bundel",
  appleWebApp: {
    capable: true,
    title: "Bundel",
    statusBarStyle: "default",
  },
  // Ensure all relative URLs in metadata resolve to absolute URLs
  // so social crawlers can fetch images correctly in production.
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_APP_URL ||
      process.env.NEXTAUTH_URL ||
      "http://localhost:3000"
  ),
  ...rootShare,
  // Pages set their own canonical and URL; the layout must not claim "/" for all of them.
  alternates: undefined,
  openGraph: { ...rootShare.openGraph, url: undefined },
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fbfbfd" },
    { media: "(prefers-color-scheme: dark)", color: "#111114" },
  ],
}

// Applies the stored/system theme before first paint so there is no flash.
const themeScript = `(function(){try{var t=localStorage.getItem('linkylink-theme')||'system';var d=t==='dark'||(t==='system'&&matchMedia('(prefers-color-scheme: dark)').matches);document.documentElement.classList.add(d?'dark':'light')}catch(e){}})()`

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className={`${allo.variable} ${interFallback.variable} font-sans antialiased`}>
        <Providers>
          {children}
        </Providers>
        {/* Rybbit Analytics */}
        <Script
          src="https://app.rybbit.io/api/script.js"
          data-site-id="f67ba44934d8"
          strategy="afterInteractive"
        />
      </body>
    </html>
  )
}
