
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { supabase } from "@/lib/supabase";

export const instant = false;

type BlogPost = {
  title: string;
  slug: string;
  content: string;
  category: string;
  description: string;
  seo_title: string | null;
  seo_description: string | null;
  published: boolean;
  created_at: string;
};

async function getPost(slug: string): Promise<BlogPost | null> {
  const { data, error } = await supabase
    .from("blog_posts")
    .select("*")
    .eq("slug", slug)
    .eq("published", true)
    .maybeSingle();

  if (error) {
    console.error("Blog article loading error:", error.message);
    return null;
  }

  return data as BlogPost | null;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);

  if (!post) {
    return {
      title: "Article Not Found | Global AI Hub",
    };
  }

  const seoTitle =
    post.seo_title || `${post.title} | Global AI Hub`;

  const seoDescription =
    post.seo_description || post.description;

  return {
    title: seoTitle,
    description: seoDescription,
    openGraph: {
      title: seoTitle,
      description: seoDescription,
      type: "article",
      publishedTime: post.created_at,
      siteName: "Global AI Hub",
    },
    twitter: {
      card: "summary",
      title: seoTitle,
      description: seoDescription,
    },
  };
}

export default async function BlogArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getPost(slug);

  if (!post) {
    notFound();
  }

  const paragraphs = post.content
    .split(/\n\s*\n/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);

  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <header className="border-b border-white/10">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-6 py-5">
          <Link href="/" className="text-xl font-bold">
            Global AI Hub
          </Link>

          <Link
            href="/blog"
            className="rounded-lg border border-white/20 px-4 py-2 text-sm hover:bg-white/10"
          >
            ← All Articles
          </Link>
        </div>
      </header>

      <article className="mx-auto max-w-3xl px-6 py-16">
        <span className="text-sm font-semibold text-cyan-400">
          {post.category}
        </span>

        <h1 className="mt-5 text-4xl font-bold leading-tight md:text-5xl">
          {post.title}
        </h1>

        <p className="mt-6 text-slate-400">
          {new Date(post.created_at).toLocaleDateString("en-US", {
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </p>

        <p className="mt-8 border-l-2 border-cyan-400 pl-5 text-xl leading-8 text-slate-300">
          {post.description}
        </p>

        <div className="mt-12 space-y-7">
          {paragraphs.map((paragraph, index) => (
            <p
              key={index}
              className="text-lg leading-9 text-slate-300"
            >
              {paragraph}
            </p>
          ))}
        </div>

        <div className="mt-16 border-t border-white/10 pt-8">
          <Link
            href="/blog"
            className="font-semibold text-cyan-400 hover:text-cyan-300"
          >
            ← Back to all articles
          </Link>
        </div>
      </article>
    </main>
  );
}
