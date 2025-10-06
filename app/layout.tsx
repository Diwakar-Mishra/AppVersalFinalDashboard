import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import StoreProvider from "@/lib/store-provider"
import { Suspense } from "react"
import "./globals.css"

export const metadata: Metadata = {
  title: "Apple Search Ads - Analytics Dashboard",
  description: "Comprehensive analytics dashboard for Apple Search Ads performance tracking",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable}`}>
        <Suspense fallback={<div>Loading...</div>}>
          <StoreProvider>{children}</StoreProvider>
          <Analytics />
        </Suspense>
      </body>
    </html>
  )
}
