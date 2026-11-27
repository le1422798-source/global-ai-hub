
"use client";

import { useEffect, useState } from "react";

type BlogPost = {
  id: string | number;
  title: string;
  slug: string;
  content: string;
  category: string;
  description: string;
  published: boolean;
  seo_title: string;
  seo_description: string;
  created_at?: string;
};

const emptyForm = {
  title: "",
  slug: "",
  content: "",
  category: "",
  description: "",
  published: false,
  seo_title: "",
  seo_description: "",
};

export default function AdminBlogPage() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState<string | number | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  async function loadPosts() {
    setLoading(true);
    setMessage("");

    try {
      const response = await fetch("/api/admin/blog");
      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Blog articles load nahi ho sake.");
      }

      setPosts(result.posts || []);
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "Kuch ghalat ho gaya."
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadPosts();
  }, []);

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) {
    const { name, value } = e.target;

    setForm((previous) => ({
      ...previous,
      [name]: name === "published" ? value === "true" : value,
    }));
  }

  function editPost(post: BlogPost) {
    setEditingId(post.id);
    setForm({
      title: post.title || "",
      slug: post.slug || "",
      content: post.content || "",
      category: post.category || "",
      description: post.description || "",
      published: Boolean(post.published),
      seo_title: post.seo_title || "",
      seo_description: post.seo_description || "",
    });

    setMessage("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function cancelEdit() {
    setEditingId(null);
    setForm(emptyForm);
    setMessage("");
  }

  async function savePost(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSaving(true);
    setMessage("");

    try {
      const response = await fetch("/api/admin/blog", {
        method: editingId !== null ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(
          editingId !== null ? { ...form, id: editingId } : form
        ),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Blog save nahi ho saka.");
      }

      setMessage(
        editingId !== null
          ? "Blog article successfully update ho gaya!"
          : "Blog article successfully add ho gaya!"
      );

      setEditingId(null);
      setForm(emptyForm);
      await loadPosts();
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "Kuch ghalat ho gaya."
      );
    } finally {
      setSaving(false);
    }
  }

  async function deletePost(id: string | number) {
    const confirmed = window.confirm(
      "Kya aap waqai yeh blog article delete karna chahte hain?"
    );

    if (!confirmed) return;

    setMessage("");

    try {
      const response = await fetch("/api/admin/blog", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Blog delete nahi ho saka.");
      }

      setMessage("Blog article delete ho gaya!");
      if (editingId === id) cancelEdit();
      await loadPosts();
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "Kuch ghalat ho gaya."
      );
    }
  }

  async function togglePublished(post: BlogPost) {
    try {
      const response = await fetch("/api/admin/blog", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...post,
          published: !post.published,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Publish status change nahi hua.");
      }

      setMessage(
        post.published
          ? "Article unpublish ho gaya."
          : "Article publish ho gaya."
      );

      await loadPosts();
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "Kuch ghalat ho gaya."
      );
    }
  }

  return (
    <main className="min-h-screen bg-slate-950 px-4 py-10 text-white sm:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm text-blue-400">GLOBAL AI HUB</p>
            <h1 className="mt-2 text-3xl font-bold">Blog Management</h1>
            <p className="mt-2 text-slate-400">
              Apne blog articles yahan manage karein.
            </p>
          </div>

          <a
            href="/admin"
            className="rounded-lg border border-slate-700 px-4 py-2 hover:bg-slate-800"
          >
            ← Dashboard
          </a>
        </div>

        {message && (
          <div className="mb-6 rounded-lg border border-blue-500/30 bg-blue-500/10 p-4 text-sm text-blue-200">
            {message}
          </div>
        )}

        <section className="mb-10 rounded-2xl border border-slate-800 bg-slate-900 p-5 sm:p-7">
          <h2 className="mb-6 text-xl font-semibold">
            {editingId !== null ? "Edit Blog Article" : "Add New Blog Article"}
          </h2>

          <form onSubmit={savePost} className="space-y-5">
            <div className="grid gap-5 md:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm text-slate-300">
                  Blog Title
                </label>
                <input
                  name="title"
                  value={form.title}
                  onChange={handleChange}
                  required
                  className="w-full rounded-lg border border-slate-700 bg-slate-950 p-3 outline-none focus:border-blue-500"
                  placeholder="Enter blog title"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm text-slate-300">
                  Slug
                </label>
                <input
                  name="slug"
                  value={form.slug}
                  onChange={handleChange}
                  required
                  className="w-full rounded-lg border border-slate-700 bg-slate-950 p-3 outline-none focus:border-blue-500"
                  placeholder="example-blog-title"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm text-slate-300">
                  Category
                </label>
                <input
                  name="category"
                  value={form.category}
                  onChange={handleChange}
                  required
                  className="w-full rounded-lg border border-slate-700 bg-slate-950 p-3 outline-none focus:border-blue-500"
                  placeholder="AI Guides"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm text-slate-300">
                  SEO Title
                </label>
                <input
                  name="seo_title"
                  value={form.seo_title}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-slate-700 bg-slate-950 p-3 outline-none focus:border-blue-500"
                  placeholder="SEO title"
                />
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm text-slate-300">
                Short Description
              </label>
              <textarea
                name="description"
                value={form.description}
                onChange={handleChange}
                rows={3}
                className="w-full rounded-lg border border-slate-700 bg-slate-950 p-3 outline-none focus:border-blue-500"
                placeholder="Short blog description"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm text-slate-300">
                Blog Content
              </label>
              <textarea
                name="content"
                value={form.content}
                onChange={handleChange}
                required
                rows={10}
                className="w-full rounded-lg border border-slate-700 bg-slate-950 p-3 outline-none focus:border-blue-500"
                placeholder="Write your complete blog article here..."
              />
            </div>

            <div>
              <label className="mb-2 block text-sm text-slate-300">
                SEO Description
              </label>
              <textarea
                name="seo_description"
                value={form.seo_description}
                onChange={handleChange}
                rows={3}
                className="w-full rounded-lg border border-slate-700 bg-slate-950 p-3 outline-none focus:border-blue-500"
                placeholder="SEO meta description"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm text-slate-300">
                Publish Status
              </label>
              <select
                name="published"
                value={String(form.published)}
                onChange={handleChange}
                className="w-full rounded-lg border border-slate-700 bg-slate-950 p-3"
              >
                <option value="false">Draft (Unpublished)</option>
                <option value="true">Published</option>
              </select>
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                type="submit"
                disabled={saving}
                className="rounded-lg bg-blue-600 px-6 py-3 font-semibold hover:bg-blue-500 disabled:opacity-50"
              >
                {saving
                  ? "Saving..."
                  : editingId !== null
                    ? "Save Changes"
                    : "Add Blog Article"}
              </button>

              {editingId !== null && (
                <button
                  type="button"
                  onClick={cancelEdit}
                  className="rounded-lg border border-slate-700 px-6 py-3 hover:bg-slate-800"
                >
                  Cancel Edit
                </button>
              )}
            </div>
          </form>
        </section>

        <section className="rounded-2xl border border-slate-800 bg-slate-900 p-5 sm:p-7">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-xl font-semibold">
              All Blog Articles ({posts.length})
            </h2>

            <button
              onClick={loadPosts}
              className="rounded-lg border border-slate-700 px-4 py-2 hover:bg-slate-800"
            >
              Refresh
            </button>
          </div>

          {loading ? (
            <p className="text-slate-400">Loading articles...</p>
          ) : posts.length === 0 ? (
            <p className="text-slate-400">Abhi koi blog article nahi hai.</p>
          ) : (
            <div className="space-y-4">
              {posts.map((post) => (
                <article
                  key={post.id}
                  className="rounded-xl border border-slate-800 p-4"
                >
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="min-w-0 flex-1">
                      <h3 className="break-words text-lg font-semibold">
                        {post.title}
                      </h3>
                      <p className="mt-1 text-sm text-slate-400">
                        /{post.slug} · {post.category}
                      </p>
                      <p className="mt-2 text-sm text-slate-400">
                        {post.description}
                      </p>
                      <span
                        className={`mt-3 inline-block rounded-full px-3 py-1 text-xs ${
                          post.published
                            ? "bg-green-500/15 text-green-400"
                            : "bg-yellow-500/15 text-yellow-400"
                        }`}
                      >
                        {post.published ? "Published" : "Draft"}
                      </span>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      <button
                        onClick={() => editPost(post)}
                        className="rounded-lg bg-blue-600 px-3 py-2 text-sm hover:bg-blue-500"
                      >
                        Edit
                      </button>

                      <button
                        onClick={() => togglePublished(post)}
                        className="rounded-lg border border-slate-700 px-3 py-2 text-sm hover:bg-slate-800"
                      >
                        {post.published ? "Unpublish" : "Publish"}
                      </button>

                      <button
                        onClick={() => deletePost(post.id)}
                        className="rounded-lg bg-red-600 px-3 py-2 text-sm hover:bg-red-500"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
