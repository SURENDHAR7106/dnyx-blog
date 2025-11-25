import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"
import Link from "next/link"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "My Simple Blog",
  description: "A blog about learning Next.js",
    generator: 'v0.app'
}

// <CHANGE> Add Navbar component with navigation links
function Navbar() {
  return (
    <nav className="bg-primary text-primary-foreground shadow-md">
      <div className="max-w-3xl mx-auto px-4 py-4 flex justify-between items-center">
        <Link href="/" className="font-bold text-lg hover:opacity-80 transition">
          My Blog
        </Link>
        <div className="flex gap-6">
          <Link href="/" className="hover:opacity-80 transition">
            Home
          </Link>
          <Link href="/blog" className="hover:opacity-80 transition">
            Blog
          </Link>
          <Link href="/about" className="hover:opacity-80 transition">
            About
          </Link>
        </div>
      </div>
    </nav>
  )
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans antialiased`}>
        <Navbar />
        {children}
        <Analytics />
      </body>
    </html>
  )
}
