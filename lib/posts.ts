export interface Post {
  slug: string
  title: string
  excerpt: string
  content: string
  category: string
}

export const posts: Post[] = [
  {
    slug: "first-post",
    title: "My First Post",
    excerpt: "This is my first blog post about getting started with Next.js and creating a simple blog.",
    content: `This is my first blog post! I'm excited to share my journey of learning Next.js.

Next.js is a powerful React framework that makes building web applications easier. It provides features like server-side rendering, static generation, and API routes out of the box.

In this post, I'll be documenting my learnings and sharing tips as I progress.`,
    category: "Getting Started",
  },
  {
    slug: "learning-nextjs",
    title: "Learning Next.js",
    excerpt: "My notes about the journey of learning Next.js and App Router basics.",
    content: `Learning Next.js has been an amazing experience. The App Router, introduced in Next.js 13, is a game-changer.

Key concepts I've learned:
- File-based routing with the app directory
- Server components by default
- Dynamic routes with [slug] syntax
- Metadata API for SEO

The App Router makes it easy to organize your application and leverage server-side capabilities.`,
    category: "Learning",
  },
  {
    slug: "tailwind-tips",
    title: "Tailwind Tips",
    excerpt: "Some basic Tailwind CSS tricks and best practices I've discovered.",
    content: `Tailwind CSS has made styling web applications much faster and more consistent.

Here are some tips:
- Use responsive prefixes like md: and lg: for responsive design
- Leverage the @apply directive for custom components
- Use gap for spacing in flex and grid layouts
- Combine hover, focus, and other state modifiers for interactivity

Tailwind's utility-first approach is powerful once you get the hang of it!`,
    category: "Web Development",
  },
]
