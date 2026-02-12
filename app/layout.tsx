import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Outfit } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { Suspense } from "react"
import "./globals.css"

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
})

export const metadata: Metadata = {
  title: "Weavora Fabrics - Premium Quality Blankets, Bedsheets & Towels",
  description:
    "Weavora Fabrics - Crafting premium quality fabrics. Blankets, bedsheets, pillow covers, towels, curtains, and sofa covers. 100% cotton, superior comfort & durability.",
  keywords: "blankets, bedsheets, towels, pillow covers, curtains, sofa covers, cotton fabrics, premium quality",
  generator: "Weavora Fabrics",
  icons: {
    icon: [
      {
        url: "/assets/weavora-logo2.jpeg",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/assets/weavora-logo2.jpeg",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/assets/weavora-logo2.jpeg",
        type: "image/svg+xml",
      },
    ],
    apple: "/assets/weavora-logo2.jpeg",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable} ${outfit.variable}`}>
        <Suspense fallback={null}>{children}</Suspense>
        <Analytics />
      </body>
    </html>
  )
}
