
"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { supabase } from "@/lib/supabase";

type BlogPost = {
  title: string;
  slug: string;
  category: string;
  description: string;
  published: boolean;
  created_at: string;
};

export default function BlogPage() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadPosts() {
      const { data, error } = await supabase
        .from("blog_posts")
        .select("title, slug, category, description, published, created_at")
        .eq("published", true)
        .order("created_at", { ascending: false });

      if (error) {
        console.error("Blog loading error:", error);
      } else {
        setPosts(data || []);
      }

      setLoading(false);
    }

    loadPosts();
  }, []);

  const categories = [
    "All",
    ...Array.from(new Set(posts.map((post) => post.category))),
  ];

  const filteredPosts = useMemo(() => {
    return posts.filter((post) => {
      const matchesCategory =
        category === "All" || post.category === category;

      const matchesSearch = `${post.title} ${post.description} ${post.category}`
        .toLowerCase()
        .includes(search.toLowerCase());

      return matchesCategory && matchesSearch;
    });
  }, [posts, search, category]);

  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <header className="border-b border-white/10">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <Link href="/" className="text-xl font-bold">
            Global AI Hub
          </Link>

          <Link
            href="/"
            className="rounded-lg border border-white/20 px-4 py-2 text-sm hover:bg-white/10"
          >
            ← Home
          </Link>
        </div>
      </header>

      <section className="mx-auto max-w-7xl px-6 py-16">
        <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-cyan-400">
          Global AI Hub Blog
        </p>

        <h1 className="text-4xl font-bold md:text-6xl">
          Ideas, guides & insights.
        </h1>

        <p className="mt-5 max-w-2xl text-lg text-slate-400">
          Explore practical AI guides, technology insights and productivity tips.
        </p>

        <div className="mt-10">
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search articles..."
            className="w-full max-w-xl rounded-xl border border-white/15 bg-white/5 px-5 py-4 text-white outline-none focus:border-cyan-400"
          />
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          {categories.map((item) => (
            <button
              key={item}
              onClick={() => setCategory(item)}
              className={`rounded-full px-5 py-2 text-sm ${
                category === item
                  ? "bg-cyan-400 text-slate-950"
                  : "border border-white/15 text-slate-300 hover:bg-white/10"
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        {loading ? (
          <p className="mt-12 text-slate-400">Loading articles...</p>
        ) : (
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredPosts.map((post) => (
              <article
                key={post.slug}
                className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 transition hover:-translate-y-1 hover:border-cyan-400/50"
              >
                <span className="text-sm font-medium text-cyan-400">
                  {post.category}
                </span>

                <h2 className="mt-4 text-2xl font-bold">{post.title}</h2>

                <p className="mt-3 leading-7 text-slate-400">
                  {post.description}
                </p>

                <p className="mt-5 text-xs text-slate-500">
                  {new Date(post.created_at).toLocaleDateString()}
                </p>

                <Link
                  href={`/blog/${post.slug}`}
                  className="mt-6 inline-block font-semibold text-cyan-400 hover:text-cyan-300"
                >
                  Read article →
                </Link>
              </article>
            ))}
          </div>
        )}

        {!loading && filteredPosts.length === 0 && (
          <p className="mt-12 text-slate-400">
            No articles found. Try another search.
          </p>
        )}
      </section>
    </main>
  );
}
