
"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

type Tool = {
  name: string;
  slug: string;
  category: string;
  description: string;
  icon: string;
  color: string;
  tag: string;
  pricingType: "Free" | "Freemium" | "Paid";
};

const toolStyles: Record<string, { color: string; tag: string }> = {
  chatgpt: { color: "from-emerald-500/20 to-teal-500/10", tag: "Popular" },
  claude: { color: "from-orange-500/20 to-amber-500/10", tag: "Featured" },
  midjourney: { color: "from-purple-500/20 to-pink-500/10", tag: "Creative" },
  perplexity: { color: "from-blue-500/20 to-cyan-500/10", tag: "Research" },
  elevenlabs: { color: "from-violet-500/20 to-indigo-500/10", tag: "Popular" },
  "canva-ai": { color: "from-pink-500/20 to-rose-500/10", tag: "Design" },
};

const categories = [
  { icon: "✦", name: "AI Assistants", filter: "AI Assistant" },
  { icon: "◈", name: "Image Tools", filter: "Image Generation" },
  { icon: "⌕", name: "Research", filter: "AI Research" },
  { icon: "♫", name: "Audio Tools", filter: "AI Audio" },
  { icon: "✧", name: "Design", filter: "Design" },
];

const categoryFilters = ["All Tools", "AI Assistant", "Image Generation", "AI Research", "AI Audio", "Design"];
const pricingFilters = ["All Pricing", "Free", "Freemium", "Paid"];

const utilities = [
  { name: "Word Counter", description: "Count words, characters, sentences and paragraphs instantly.", category: "Writing Utility", icon: "📝", href: "/utilities/word-counter" },
  { name: "Character Counter", description: "Count characters with and without spaces, words and lines.", category: "Writing Utility", icon: "🔤", href: "/utilities/character-counter" },
  { name: "Password Generator", description: "Create random passwords with your preferred length and character types.", category: "Security Utility", icon: "🔐", href: "/utilities/password-generator" },
  { name: "QR Code Generator", description: "Turn text or a website link into a downloadable QR code.", category: "Productivity Utility", icon: "▦", href: "/utilities/qr-code-generator" },
];

export default function Home() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All Tools");
  const [activePricing, setActivePricing] = useState("All Pricing");
  const [light, setLight] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [tools, setTools] = useState<Tool[]>([]);
  const [toolsLoading, setToolsLoading] = useState(true);
  const [toolsError, setToolsError] = useState("");

  useEffect(() => {
    let isMounted = true;

    async function loadTools() {
      const { data, error } = await supabase
        .from("ai_tools")
        .select("name, slug, category, description, icon, pricing_type")
        .order("name", { ascending: true });

      if (!isMounted) return;

      if (error) {
        setToolsError("AI tools load nahi ho sake. Please refresh the page.");
        setToolsLoading(false);
        return;
      }

      const databaseTools: Tool[] = (data ?? []).map((item) => {
        const style = toolStyles[item.slug] ?? {
          color: "from-cyan-500/20 to-blue-500/10",
          tag: "Featured",
        };

        const pricing =
          item.pricing_type === "Free" ||
          item.pricing_type === "Freemium" ||
          item.pricing_type === "Paid"
            ? item.pricing_type
            : "Freemium";

        return {
          name: item.name,
          slug: item.slug,
          category: item.category,
          description: item.description,
          icon: item.icon || "🤖",
          color: style.color,
          tag: style.tag,
          pricingType: pricing,
        };
      });

      setTools(databaseTools);
      setToolsLoading(false);
    }

    loadTools();

    return () => {
      isMounted = false;
    };
  }, []);

  const filteredTools = tools.filter((tool) => {
    const searchTerm = search.toLowerCase();
    const matchesSearch =
      tool.name.toLowerCase().includes(searchTerm) ||
      tool.description.toLowerCase().includes(searchTerm) ||
      tool.category.toLowerCase().includes(searchTerm) ||
      tool.pricingType.toLowerCase().includes(searchTerm);
    const matchesCategory = activeCategory === "All Tools" || tool.category === activeCategory;
    const matchesPricing = activePricing === "All Pricing" || tool.pricingType === activePricing;
    return matchesSearch && matchesCategory && matchesPricing;
  });

  function selectCategory(category: string) {
    setActiveCategory(category);
    document.getElementById("tools")?.scrollIntoView({ behavior: "smooth" });
  }

  function resetFilters() {
    setSearch("");
    setActiveCategory("All Tools");
    setActivePricing("All Pricing");
  }

  return (
    <main id="home" className={light ? "min-h-screen bg-white text-slate-900" : "min-h-screen bg-[#080b12] text-white"}>
      <header className={`sticky top-0 z-50 border-b backdrop-blur-xl ${light ? "border-slate-200 bg-white/90" : "border-white/10 bg-[#080b12]/90"}`}>
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <a href="#" className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400 to-blue-600 text-xl font-bold text-white">G</div>
            <span className="text-xl font-bold tracking-tight">Global<span className="text-cyan-400">AI</span>Hub</span>
          </a>

          <div className="hidden items-center gap-6 text-sm font-medium lg:flex">
            <a href="#home" className="opacity-75 transition hover:text-cyan-400">Home</a>
            <a href="#tools" className="opacity-75 transition hover:text-cyan-400">AI Tools</a>
            <a href="#categories" className="opacity-75 transition hover:text-cyan-400">Categories</a>
            <a href="#utilities" className="opacity-75 transition hover:text-cyan-400">Free Utilities</a>
            <a href="/blog" className="opacity-75 transition hover:text-cyan-400">Blog</a>
            <a href="#about" className="opacity-75 transition hover:text-cyan-400">About Us</a>
          </div>

          <div className="flex items-center gap-2">
            <button onClick={() => setLight(!light)} className={`rounded-full border px-3 py-2 text-sm transition ${light ? "border-slate-300 hover:bg-slate-100" : "border-white/15 hover:bg-white/10"}`}>
              {light ? "☾ Dark" : "☀ Light"}
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileMenuOpen}
              className={`rounded-xl border px-3 py-2 text-lg transition lg:hidden ${light ? "border-slate-300 hover:bg-slate-100" : "border-white/15 hover:bg-white/10"}`}
            >
              {mobileMenuOpen ? "✕" : "☰"}
            </button>
          </div>
        </nav>

        {mobileMenuOpen && (
          <div className={`border-t px-6 py-4 lg:hidden ${light ? "border-slate-200 bg-white" : "border-white/10 bg-[#080b12]"}`}>
            <div className="mx-auto flex max-w-7xl flex-col gap-1 text-sm font-medium">
              {[
                { label: "Home", href: "#home" },
                { label: "AI Tools", href: "#tools" },
                { label: "Categories", href: "#categories" },
                { label: "Free Utilities", href: "#utilities" },
                { label: "Blog", href: "/blog" },
                { label: "About Us", href: "#about" },
              ].map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`rounded-xl px-4 py-3 transition hover:text-cyan-400 ${light ? "hover:bg-slate-100" : "hover:bg-white/5"}`}
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>
        )}
      </header>

      <section className="relative overflow-hidden px-6 pb-24 pt-24 text-center md:pt-32">
        <div className="pointer-events-none absolute left-1/2 top-10 h-80 w-80 -translate-x-1/2 rounded-full bg-blue-600/20 blur-[120px]" />
        <div className="relative mx-auto max-w-4xl">
          <div className={`mb-8 inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-medium ${light ? "border-blue-200 bg-blue-50 text-blue-700" : "border-cyan-400/20 bg-cyan-400/5 text-cyan-300"}`}>
            <span className="h-2 w-2 rounded-full bg-cyan-400" />
            YOUR GATEWAY TO THE WORLD OF AI
          </div>

          <h1 className="text-5xl font-bold leading-tight tracking-tight md:text-7xl">
            Discover the power
            <br />
            of{" "}
            <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-500 bg-clip-text text-transparent">Artificial Intelligence.</span>
          </h1>

          <p className={`mx-auto mt-7 max-w-2xl text-base leading-8 md:text-lg ${light ? "text-slate-600" : "text-slate-400"}`}>
            Explore powerful AI tools, discover useful resources and find smarter ways to work, create and grow.
          </p>

          <div className={`mx-auto mt-10 flex max-w-2xl items-center rounded-2xl border p-2 shadow-2xl ${light ? "border-slate-200 bg-white shadow-slate-200" : "border-white/10 bg-white/[0.05] shadow-black/30"}`}>
            <span className="px-3 text-xl text-slate-400">⌕</span>
            <input
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                document.getElementById("tools")?.scrollIntoView({ behavior: "smooth" });
              }}
              placeholder="Search AI tools, categories and more..."
              className="min-w-0 flex-1 bg-transparent py-3 text-sm outline-none placeholder:text-slate-500"
            />
            <a href="#tools" className="rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:opacity-90">Explore</a>
          </div>

          <p className="mt-5 text-xs text-slate-500">Discover tools for creativity, productivity, research and more.</p>
        </div>
      </section>

      <section id="categories" className="mx-auto max-w-7xl px-6 pb-16">
        <div className="mb-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-400">Explore by interest</p>
          <h2 className="mt-3 text-3xl font-bold">Browse Categories</h2>
        </div>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
          {categories.map((category) => (
            <button
              type="button"
              onClick={() => selectCategory(category.filter)}
              key={category.name}
              className={`rounded-2xl border p-5 text-left transition hover:-translate-y-1 hover:border-cyan-400/40 ${activeCategory === category.filter ? "border-cyan-400 bg-cyan-400/10" : light ? "border-slate-200 bg-slate-50 hover:bg-blue-50" : "border-white/10 bg-white/[0.03] hover:bg-white/[0.07]"}`}
            >
              <span className="text-2xl text-cyan-400">{category.icon}</span>
              <p className="mt-4 text-sm font-semibold">{category.name}</p>
            </button>
          ))}
        </div>
      </section>

      <section id="tools" className="mx-auto max-w-7xl px-6 py-16">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-400">Handpicked resources</p>
            <h2 className="mt-3 text-3xl font-bold">Explore AI Tools</h2>
            <p className="mt-2 text-sm text-slate-500">Discover tools that help you do more.</p>
          </div>
          <span className="text-sm text-slate-500">{filteredTools.length} tools found</span>
        </div>

        <div className="mb-4">
          <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-slate-500">Filter by category</p>
          <div className="flex flex-wrap gap-2">
            {categoryFilters.map((category) => (
              <button key={category} onClick={() => setActiveCategory(category)} className={`rounded-full border px-4 py-2 text-xs font-medium transition ${activeCategory === category ? "border-cyan-400 bg-cyan-400 text-slate-950" : light ? "border-slate-200 text-slate-600 hover:border-cyan-400" : "border-white/10 text-slate-400 hover:border-cyan-400/50 hover:text-white"}`}>
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="mb-8">
          <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-slate-500">Filter by pricing</p>
          <div className="flex flex-wrap gap-2">
            {pricingFilters.map((pricing) => (
              <button key={pricing} onClick={() => setActivePricing(pricing)} className={`rounded-full border px-4 py-2 text-xs font-medium transition ${activePricing === pricing ? "border-purple-400 bg-purple-400 text-slate-950" : light ? "border-slate-200 text-slate-600 hover:border-purple-400" : "border-white/10 text-slate-400 hover:border-purple-400/50 hover:text-white"}`}>
                {pricing}
              </button>
            ))}
          </div>
        </div>

        {toolsLoading && (
          <p className="py-10 text-center text-sm text-slate-500">
            Loading AI tools...
          </p>
        )}

        {!toolsLoading && toolsError && (
          <p className="py-10 text-center text-sm text-red-400">{toolsError}</p>
        )}

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredTools.map((tool) => (
            <a key={tool.name} href={`/tools/${tool.slug}`} aria-label={`View ${tool.name} details`} className={`group block rounded-2xl border p-6 transition duration-300 hover:-translate-y-1 hover:border-cyan-400/40 ${light ? "border-slate-200 bg-slate-50" : "border-white/10 bg-white/[0.03]"}`}>
              <div className="flex items-start justify-between">
                <div className={`flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${tool.color} text-3xl text-cyan-400`}>{tool.icon}</div>
                <span className="rounded-full border border-cyan-400/20 px-3 py-1 text-[10px] font-semibold text-cyan-400">{tool.tag}</span>
              </div>
              <p className="mt-6 text-xs font-medium text-cyan-400">{tool.category}</p>
              <h3 className="mt-2 text-xl font-bold">{tool.name}</h3>
              <p className={`mt-3 min-h-12 text-sm leading-6 ${light ? "text-slate-600" : "text-slate-400"}`}>{tool.description}</p>
              <div className="mt-5">
                <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${tool.pricingType === "Free" ? "bg-emerald-400/10 text-emerald-400" : tool.pricingType === "Paid" ? "bg-orange-400/10 text-orange-400" : "bg-blue-400/10 text-blue-400"}`}>{tool.pricingType}</span>
              </div>
              <div className={`mt-6 border-t pt-4 ${light ? "border-slate-200" : "border-white/10"}`}>
                <span className="text-sm font-semibold text-cyan-400">View tool details →</span>
              </div>
            </a>
          ))}
        </div>

        {!toolsLoading && !toolsError && filteredTools.length === 0 && (
          <div className="py-12 text-center">
            <p className="text-lg font-semibold">No tools found</p>
            <p className="mt-2 text-sm text-slate-500">Try another search or change your filters.</p>
            <button onClick={resetFilters} className="mt-5 rounded-xl bg-cyan-400 px-5 py-3 text-sm font-bold text-slate-950 transition hover:bg-cyan-300">Clear all filters</button>
          </div>
        )}
      </section>

      <section id="utilities" className="mx-auto max-w-7xl px-6 py-16">
        <div className="mb-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-400">Useful everyday tools</p>
          <h2 className="mt-3 text-3xl font-bold">Free Online Utilities</h2>
          <p className="mt-2 text-sm text-slate-500">Simple tools to help you write, create and work more efficiently.</p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {utilities.map((utility) => (
            <a
              key={utility.name}
              href={utility.href}
              className={`group block rounded-2xl border p-6 transition duration-300 hover:-translate-y-1 hover:border-cyan-400/50 ${light ? "border-slate-200 bg-slate-50 hover:bg-blue-50" : "border-white/10 bg-white/[0.03] hover:bg-white/[0.06]"}`}
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-500/20 to-blue-500/10 text-3xl">{utility.icon}</div>
              <p className="mt-6 text-xs font-medium text-cyan-400">{utility.category}</p>
              <h3 className="mt-2 text-xl font-bold">{utility.name}</h3>
              <p className={`mt-3 min-h-16 text-sm leading-6 ${light ? "text-slate-600" : "text-slate-400"}`}>{utility.description}</p>
              <div className={`mt-6 border-t pt-4 ${light ? "border-slate-200" : "border-white/10"}`}>
                <span className="text-sm font-semibold text-cyan-400">Use free tool →</span>
              </div>
            </a>
          ))}
        </div>
      </section>

      <section id="about" className="mx-auto max-w-7xl px-6 py-20">
        <div className="rounded-3xl border border-cyan-400/20 bg-gradient-to-br from-blue-950/70 to-[#101827] px-8 py-14 text-center md:px-16">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-400">One destination. Endless possibilities.</p>
          <h2 className="mx-auto mt-5 max-w-2xl text-3xl font-bold md:text-4xl">Make technology work smarter for you.</h2>
          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-slate-400">Discover useful tools, learn new skills and explore what is possible with modern technology.</p>
          <a href="#tools" className="mt-8 inline-flex rounded-xl bg-cyan-400 px-6 py-3 text-sm font-bold text-slate-950 transition hover:bg-cyan-300">Start Exploring →</a>
        </div>
      </section>

      <footer className={`border-t px-6 py-8 ${light ? "border-slate-200" : "border-white/10"}`}>
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 text-sm text-slate-500 md:flex-row">
          <p>© 2026 Global AI Hub. All rights reserved.</p>
          <p>Discover. Create. Innovate.</p>
        </div>
      </footer>
    </main>
  );
}
