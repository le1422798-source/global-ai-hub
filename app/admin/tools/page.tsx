
"use client";

import { useCallback, useEffect, useState } from "react";

type Tool = {
  id: string | number;
  name: string;
  slug: string;
  category: string;
  description: string;
  icon: string;
  website_url: string;
  pricing_type: "Free" | "Freemium" | "Paid";
};

const emptyForm = {
  name: "",
  slug: "",
  category: "",
  description: "",
  icon: "",
  website_url: "",
  pricing_type: "Freemium" as "Free" | "Freemium" | "Paid",
};

export default function ManageToolsPage() {
  const [tools, setTools] = useState<Tool[]>([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState<string | number | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const loadTools = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/admin/tools", {
        cache: "no-store",
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "AI tools load nahi ho sake.");
      }

      setTools(result.tools || []);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "AI tools load nahi ho sake."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadTools();
  }, [loadTools]);

  function updateField(
    field: keyof typeof emptyForm,
    value: string
  ) {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }));
  }

  function resetForm() {
    setForm(emptyForm);
    setEditingId(null);
    setMessage("");
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true);
    setMessage("");
    setError("");

    try {
      const isEditing = editingId !== null;

      const response = await fetch("/api/admin/tools", {
        method: isEditing ? "PATCH" : "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(
          isEditing ? { ...form, id: editingId } : form
        ),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "AI tool save nahi ho saka.");
      }

      setMessage(
        isEditing
          ? "AI tool successfully update ho gayi!"
          : "AI tool successfully add ho gaya!"
      );

      resetForm();
      await loadTools();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Kuch ghalat ho gaya."
      );
    } finally {
      setSaving(false);
    }
  }

  function startEditing(tool: Tool) {
    setEditingId(tool.id);
    setForm({
      name: tool.name,
      slug: tool.slug,
      category: tool.category,
      description: tool.description,
      icon: tool.icon,
      website_url: tool.website_url,
      pricing_type: tool.pricing_type,
    });

    setMessage("");
    setError("");

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }

  async function deleteTool(tool: Tool) {
    const confirmed = window.confirm(
      `Kya aap "${tool.name}" ko permanently delete karna chahte hain?`
    );

    if (!confirmed) return;

    setError("");
    setMessage("");

    try {
      const response = await fetch("/api/admin/tools", {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ id: tool.id }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "AI tool delete nahi ho saki.");
      }

      if (editingId === tool.id) {
        resetForm();
      }

      setMessage(`${tool.name} successfully delete ho gaya!`);
      await loadTools();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Delete karte waqt error aaya."
      );
    }
  }

  const inputClass =
    "w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-gray-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100";

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-10 text-gray-900">
      <div className="mx-auto max-w-5xl">
        <div className="mb-8">
          <a
            href="/admin"
            className="mb-5 inline-block text-sm font-semibold text-blue-600 hover:underline"
          >
            ← Back to Dashboard
          </a>

          <h1 className="text-3xl font-bold tracking-tight">
            Manage AI Tools
          </h1>

          <p className="mt-2 text-gray-500">
            Add, edit and manage AI tools in your database.
          </p>
        </div>

        <section className="mb-10 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
          <h2 className="mb-6 text-xl font-bold">
            {editingId !== null ? "Edit AI Tool" : "Add New AI Tool"}
          </h2>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid gap-5 md:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-semibold">
                  Tool Name
                </label>
                <input
                  className={inputClass}
                  value={form.name}
                  onChange={(e) => updateField("name", e.target.value)}
                  placeholder="e.g. ChatGPT"
                  required
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold">
                  Slug
                </label>
                <input
                  className={inputClass}
                  value={form.slug}
                  onChange={(e) => updateField("slug", e.target.value)}
                  placeholder="e.g. chatgpt"
                  required
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold">
                  Category
                </label>
                <input
                  className={inputClass}
                  value={form.category}
                  onChange={(e) => updateField("category", e.target.value)}
                  placeholder="e.g. AI Assistant"
                  required
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold">
                  Icon (Emoji)
                </label>
                <input
                  className={inputClass}
                  value={form.icon}
                  onChange={(e) => updateField("icon", e.target.value)}
                  placeholder="e.g. 🤖"
                  required
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold">
                  Website URL
                </label>
                <input
                  className={inputClass}
                  type="url"
                  value={form.website_url}
                  onChange={(e) => updateField("website_url", e.target.value)}
                  placeholder="https://example.com"
                  required
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold">
                  Pricing Type
                </label>
                <select
                  className={inputClass}
                  value={form.pricing_type}
                  onChange={(e) =>
                    updateField("pricing_type", e.target.value)
                  }
                >
                  <option value="Free">Free</option>
                  <option value="Freemium">Freemium</option>
                  <option value="Paid">Paid</option>
                </select>
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold">
                Description
              </label>
              <textarea
                className={inputClass}
                rows={4}
                value={form.description}
                onChange={(e) => updateField("description", e.target.value)}
                placeholder="Describe this AI tool..."
                required
              />
            </div>

            {message && (
              <p className="rounded-xl bg-green-50 p-3 text-sm font-medium text-green-700">
                {message}
              </p>
            )}

            {error && (
              <p className="rounded-xl bg-red-50 p-3 text-sm font-medium text-red-700">
                {error}
              </p>
            )}

            <div className="flex flex-wrap gap-3">
              <button
                type="submit"
                disabled={saving}
                className="rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:opacity-50"
              >
                {saving
                  ? "Please wait..."
                  : editingId !== null
                    ? "Save Changes"
                    : "+ Add AI Tool"}
              </button>

              {editingId !== null && (
                <button
                  type="button"
                  onClick={resetForm}
                  className="rounded-xl border border-gray-300 px-6 py-3 font-semibold hover:bg-gray-100"
                >
                  Cancel Edit
                </button>
              )}
            </div>
          </form>
        </section>

        <section>
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-xl font-bold">Existing AI Tools</h2>
              <p className="mt-1 text-sm text-gray-500">
                Total tools: {tools.length}
              </p>
            </div>

            <button
              onClick={loadTools}
              disabled={loading}
              className="rounded-xl border border-gray-300 bg-white px-4 py-2 text-sm font-semibold hover:bg-gray-100 disabled:opacity-50"
            >
              {loading ? "Loading..." : "Refresh"}
            </button>
          </div>

          {loading ? (
            <p className="rounded-xl border border-gray-200 bg-white p-6 text-gray-500">
              AI tools load ho rahe hain...
            </p>
          ) : tools.length === 0 ? (
            <p className="rounded-xl border border-gray-200 bg-white p-6 text-gray-500">
              Abhi koi AI tool nahi mili.
            </p>
          ) : (
            <div className="grid gap-4 md:grid-cols-2">
              {tools.map((tool) => (
                <article
                  key={tool.id}
                  className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm"
                >
                  <div className="flex items-start gap-3">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-2xl">
                      {tool.icon}
                    </div>

                    <div className="min-w-0 flex-1">
                      <h3 className="break-words text-lg font-bold">
                        {tool.name}
                      </h3>
                      <p className="mt-1 text-sm text-gray-500">
                        {tool.category} · {tool.pricing_type}
                      </p>
                    </div>
                  </div>

                  <p className="mt-4 line-clamp-3 text-sm text-gray-600">
                    {tool.description}
                  </p>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-gray-100 pt-4">
                    <a
                      href={tool.website_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-semibold text-blue-600 hover:underline"
                    >
                      Visit Website ↗
                    </a>

                    <div className="flex gap-2">
                      <button
                        onClick={() => startEditing(tool)}
                        className="rounded-lg bg-amber-50 px-3 py-2 text-sm font-semibold text-amber-700 hover:bg-amber-100"
                      >
                        Edit
                      </button>

                      <button
                        onClick={() => deleteTool(tool)}
                        className="rounded-lg bg-red-50 px-3 py-2 text-sm font-semibold text-red-700 hover:bg-red-100"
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
