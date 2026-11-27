
import Link from "next/link";
import { notFound } from "next/navigation";

export const instant = false;

const toolData: Record<string, {
  name: string;
  category: string;
  description: string;
  features: string[];
  pricing: string;
  pros: string[];
  cons: string[];
  alternatives: string[];
  website: string;
}> = {
  chatgpt: {
    name: "ChatGPT",
    category: "AI Assistant",
    description: "An AI assistant that helps with writing, research, learning, coding and everyday tasks.",
    features: ["AI conversations", "Writing and editing", "Coding assistance", "Research and learning"],
    pricing: "Free plan available. Paid plans and features may vary.",
    pros: ["Versatile for many tasks", "Easy to use", "Useful for writing and coding"],
    cons: ["Some features require a paid plan", "AI responses can contain mistakes"],
    alternatives: ["Claude", "Perplexity"],
    website: "https://chatgpt.com",
  },
  claude: {
    name: "Claude",
    category: "AI Assistant",
    description: "An AI assistant designed to help with writing, analysis, coding and working with documents.",
    features: ["Writing assistance", "Document analysis", "Coding help", "Problem solving"],
    pricing: "Free plan available. Paid plans and features may vary.",
    pros: ["Strong writing assistance", "Useful for long documents", "Helpful for analysis"],
    cons: ["Usage limits may apply", "Some features require a paid plan"],
    alternatives: ["ChatGPT", "Perplexity"],
    website: "https://claude.ai",
  },
  midjourney: {
    name: "Midjourney",
    category: "Image Generation",
    description: "An AI image generation platform for creating images from text prompts.",
    features: ["AI image generation", "Creative visual concepts", "Image variations", "Style exploration"],
    pricing: "Paid plans. Check the official website for current pricing.",
    pros: ["Creative image generation", "Many visual styles", "Useful for concept art"],
    cons: ["Paid subscription required", "Results may need prompt refinement"],
    alternatives: ["Canva AI", "Adobe Firefly"],
    website: "https://www.midjourney.com",
  },
  perplexity: {
    name: "Perplexity",
    category: "AI Research",
    description: "An AI-powered answer engine for exploring topics and researching information.",
    features: ["Question answering", "Source-linked research", "Topic exploration", "Follow-up questions"],
    pricing: "Free plan available. Paid plans and features may vary.",
    pros: ["Useful for research", "Provides source links", "Simple question-based interface"],
    cons: ["Sources should be checked", "Some features require a paid plan"],
    alternatives: ["ChatGPT", "Claude"],
    website: "https://www.perplexity.ai",
  },
  elevenlabs: {
    name: "ElevenLabs",
    category: "AI Audio",
    description: "An AI audio platform for generating realistic voices and speech.",
    features: ["Text to speech", "AI voice generation", "Voice tools", "Audio creation"],
    pricing: "Free and paid options may be available. Check current plans.",
    pros: ["Realistic voice generation", "Useful for audio projects", "Multiple voice options"],
    cons: ["Usage limits may apply", "Some features require payment"],
    alternatives: ["Other AI voice platforms", "Audio editing tools"],
    website: "https://elevenlabs.io",
  },
  "canva-ai": {
    name: "Canva AI",
    category: "Design",
    description: "A design platform with AI-powered features for creating visual content.",
    features: ["Graphic design", "AI-assisted creation", "Presentation design", "Social media visuals"],
    pricing: "Free and paid plans. Check the official website for current details.",
    pros: ["Beginner-friendly", "Many design templates", "Useful for visual content"],
    cons: ["Some features require a paid plan", "Advanced designs may need editing"],
    alternatives: ["Adobe Express", "Midjourney"],
    website: "https://www.canva.com",
  },
};

export function generateStaticParams() {
  return Object.keys(toolData).map((slug) => ({ slug }));
}

export default async function ToolPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const tool = toolData[slug];

  if (!tool) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-[#080b12] text-white">
      <header className="border-b border-white/10">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
          <Link href="/" className="text-xl font-bold">
            Global<span className="text-cyan-400">AI</span>Hub
          </Link>

          <Link href="/" className="text-sm text-slate-400 hover:text-cyan-400">
            ← Back to all tools
          </Link>
        </nav>
      </header>

      <section className="mx-auto max-w-5xl px-6 py-20">
        <p className="text-sm font-semibold uppercase tracking-widest text-cyan-400">
          {tool.category}
        </p>

        <h1 className="mt-5 text-5xl font-bold md:text-6xl">
          {tool.name}
        </h1>

        <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-400">
          {tool.description}
        </p>

        <a
          href={tool.website}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-9 inline-flex rounded-xl bg-cyan-400 px-7 py-4 font-bold text-slate-950 transition hover:bg-cyan-300"
        >
          Visit Official Website ↗
        </a>

        <div className="mt-16 grid gap-6 md:grid-cols-2">
          <section className="rounded-2xl border border-white/10 bg-white/[0.03] p-7">
            <h2 className="text-2xl font-bold">Key Features</h2>
            <ul className="mt-5 space-y-3 text-slate-400">
              {tool.features.map((item) => (
                <li key={item}>✦ {item}</li>
              ))}
            </ul>
          </section>

          <section className="rounded-2xl border border-white/10 bg-white/[0.03] p-7">
            <h2 className="text-2xl font-bold">Pricing</h2>
            <p className="mt-5 leading-7 text-slate-400">
              {tool.pricing}
            </p>
          </section>

          <section className="rounded-2xl border border-white/10 bg-white/[0.03] p-7">
            <h2 className="text-2xl font-bold">Advantages</h2>
            <ul className="mt-5 space-y-3 text-slate-400">
              {tool.pros.map((item) => (
                <li key={item}>✓ {item}</li>
              ))}
            </ul>
          </section>

          <section className="rounded-2xl border border-white/10 bg-white/[0.03] p-7">
            <h2 className="text-2xl font-bold">Limitations</h2>
            <ul className="mt-5 space-y-3 text-slate-400">
              {tool.cons.map((item) => (
                <li key={item}>• {item}</li>
              ))}
            </ul>
          </section>

          <section className="rounded-2xl border border-white/10 bg-white/[0.03] p-7 md:col-span-2">
            <h2 className="text-2xl font-bold">Alternatives</h2>
            <div className="mt-5 flex flex-wrap gap-3">
              {tool.alternatives.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-cyan-400/20 px-5 py-2 text-sm text-cyan-300"
                >
                  {item}
                </span>
              ))}
            </div>
          </section>
        </div>
      </section>

      <footer className="border-t border-white/10 px-6 py-8 text-center text-sm text-slate-500">
        © 2026 Global AI Hub. All rights reserved.
      </footer>
    </main>
  );
}
