import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";

export const metadata = {
  title: "Blog",
};

function BlogPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-24">
      <Link
        href="/"
        className="group mb-12 inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" />
        Back to home
      </Link>

      <h1 className="text-3xl font-bold tracking-tight">Blog</h1>
      <p className="mt-4 max-w-xl leading-relaxed text-muted-foreground">
        Thoughts on web development, software engineering, technology, or anything that intrigues me. First posts are on the way.
      </p>
    </div>
  );
}

export default BlogPage
