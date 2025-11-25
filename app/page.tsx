import Link from "next/link"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Home | My Simple Blog",
  description: "Welcome to my simple blog",
}

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <div className="max-w-3xl mx-auto px-4 py-12">
        <h1 className="text-4xl font-bold text-foreground mb-4">My Simple Blog</h1>
        <p className="text-lg text-muted-foreground mb-8">
          Welcome! This is a simple blog built with Next.js and Tailwind CSS. Explore my thoughts on web development and
          learning.
        </p>
        <Link
          href="/blog"
          className="inline-block bg-primary text-primary-foreground px-6 py-3 rounded-lg hover:opacity-90 transition font-semibold"
        >
          Go to Blog
        </Link>
      </div>
    </main>
  )
}
