import Link from "next/link"
import { posts } from "@/lib/posts"
import { notFound } from "next/navigation"
import type { Metadata } from "next"

export async function generateStaticParams() {
  return posts.map((post) => ({
    slug: post.slug,
  }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const post = posts.find((p) => p.slug === slug)

  if (!post) {
    return {
      title: "Post not found",
    }
  }

  return {
    title: `${post.title} | My Simple Blog`,
    description: post.excerpt,
  }
}

export default async function BlogPost({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const post = posts.find((p) => p.slug === slug)

  if (!post) {
    notFound()
  }

  return (
    <main className="min-h-screen bg-background">
      <div className="max-w-3xl mx-auto px-4 py-12">
        <Link href="/blog" className="text-primary hover:opacity-80 transition mb-8 inline-block">
          ← Back to blog
        </Link>

        <article className="prose prose-invert max-w-none">
          <div className="mb-6">
            <span className="bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm">{post.category}</span>
          </div>
          <h1 className="text-4xl font-bold text-foreground mb-4">{post.title}</h1>
          <p className="text-lg text-muted-foreground mb-8">{post.excerpt}</p>

          <div className="bg-card border border-border rounded-lg p-8">
            <div className="text-foreground whitespace-pre-wrap leading-relaxed">{post.content}</div>
          </div>
        </article>

        <Link href="/blog" className="text-primary hover:opacity-80 transition mt-12 inline-block">
          ← Back to blog
        </Link>
      </div>
    </main>
  )
}
