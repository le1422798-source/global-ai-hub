
import type { MetadataRoute } from "next";
import { supabase } from "@/lib/supabase";

const baseUrl = "https://global-ai-hub-puce.vercel.app";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticPages = [
    "",
    "/blog",
    "/utilities/word-counter",
    "/utilities/character-counter",
    "/utilities/password-generator",
    "/utilities/qr-code-generator",
  ];

  const pages: MetadataRoute.Sitemap = staticPages.map((page) => ({
    url: `${baseUrl}${page}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: page === "" ? 1 : 0.8,
  }));

  const { data, error } = await supabase
    .from("blog_posts")
    .select("slug, created_at")
    .eq("published", true);

  if (error) {
    console.error("Sitemap blog loading error:", error.message);
    return pages;
  }

  const articles: MetadataRoute.Sitemap = (data || []).map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: post.created_at
      ? new Date(post.created_at)
      : new Date(),
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [...pages, ...articles];
}
