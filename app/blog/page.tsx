import Link from "next/link"
import { posts } from "@/lib/posts"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Blog | My Simple Blog",
  description: "Read my blog posts",
}

export default function Blog() {
  return (
    <main className="min-h-screen bg-background">
      <div className="max-w-3xl mx-auto px-4 py-12">
        <h1 className="text-4xl font-bold text-foreground mb-12">Blog Posts</h1>

        <div className="grid gap-6">
          {posts.map((post) => (
            <article
              key={post.slug}
              className="bg-card border border-border rounded-lg p-6 hover:shadow-lg hover:-translate-y-1 transition-all duration-200"
            >
              <div className="flex items-start justify-between gap-4 mb-3">
                <h2 className="text-2xl font-bold text-foreground">{post.title}</h2>
                <span className="bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm whitespace-nowrap">
                  {post.category}
                </span>
              </div>
              <p className="text-muted-foreground mb-4">{post.excerpt}</p>
              <Link
                href={`/blog/${post.slug}`}
                className="inline-block text-primary hover:opacity-80 transition font-semibold"
              >
                Read more →
              </Link>
            </article>
          ))}
        </div>
      </div>
    </main>
  )
}
