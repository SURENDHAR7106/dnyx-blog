import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "About | My Simple Blog",
  description: "About the author",
}

export default function About() {
  return (
    <main className="min-h-screen bg-background">
      <div className="max-w-3xl mx-auto px-4 py-12">
        <h1 className="text-4xl font-bold text-foreground mb-8">About Me</h1>
        <div className="prose prose-invert max-w-none">
          <p className="text-lg text-muted-foreground leading-relaxed mb-6">
            Hi! I'm a passionate web developer learning Next.js and modern web technologies. This blog is my journey of
            discovery and growth as I explore the world of full-stack development.
          </p>
          <p className="text-lg text-muted-foreground leading-relaxed">
            When I'm not coding, you can find me exploring new frameworks, reading documentation, and sharing what I
            learn along the way. Welcome to my digital space!
          </p>
        </div>
      </div>
    </main>
  )
}
