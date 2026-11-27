"use client";

import { useMemo, useState } from "react";

export default function CharacterCounterPage() {
  const [text, setText] = useState("");

  const stats = useMemo(() => {
    const words = text.trim() ? text.trim().split(/\\s+/).length : 0;
    const characters = text.length;
    const charactersWithoutSpaces = text.replace(/\\s/g, "").length;
    const lines = text ? text.split(/\\r?\\n/).length : 0;

    return { words, characters, charactersWithoutSpaces, lines };
  }, [text]);

  const copyText = async () => {
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // Clipboard access may be unavailable in some browser contexts.
    }
  };

  return (
    <main className="min-h-screen bg-slate-950 px-4 py-12 text-white">
      <div className="mx-auto max-w-4xl">
        <a
          href="/"
          className="inline-flex items-center gap-2 text-sm text-slate-400 transition hover:text-white"
        >
          <span aria-hidden="true">←</span> Back to Global AI Hub
        </a>

        <section className="mt-8 text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-cyan-400/20 bg-cyan-400/10 text-2xl">
            🔤
          </div>
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-cyan-300">
            Free Online Utility
          </p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">
            Character Counter
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-slate-400">
            Count characters, characters without spaces, words, and lines instantly.
            Your text stays in your browser.
          </p>
        </section>

        <section className="mt-10 rounded-3xl border border-slate-800 bg-slate-900/80 p-5 shadow-2xl shadow-black/20 sm:p-7">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
            <label htmlFor="character-text" className="text-sm font-semibold text-slate-200">
              Enter or paste your text
            </label>
            <span className="text-xs text-slate-500">Live count</span>
          </div>

          <textarea
            id="character-text"
            value={text}
            onChange={(event) => setText(event.target.value)}
            placeholder="Start typing or paste your text here..."
            className="min-h-[260px] w-full resize-y rounded-2xl border border-slate-700 bg-slate-950 p-5 text-base leading-7 text-slate-100 outline-none transition placeholder:text-slate-600 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/10"
          />

          <div className="mt-4 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => setText("")}
              className="rounded-xl border border-slate-700 px-5 py-2.5 text-sm font-semibold text-slate-300 transition hover:border-slate-500 hover:bg-slate-800"
            >
              Clear Text
            </button>
            <button
              type="button"
              onClick={copyText}
              disabled={!text}
              className="rounded-xl bg-cyan-400 px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Copy Text
            </button>
          </div>
        </section>

        <section className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { label: "Characters", value: stats.characters, detail: "Including spaces" },
            { label: "Without Spaces", value: stats.charactersWithoutSpaces, detail: "Spaces excluded" },
            { label: "Words", value: stats.words, detail: "Word count" },
            { label: "Lines", value: stats.lines, detail: "Text lines" },
          ].map((item) => (
            <div
              key={item.label}
              className="rounded-2xl border border-slate-800 bg-slate-900 p-5"
            >
              <p className="text-sm text-slate-400">{item.label}</p>
              <p className="mt-2 text-3xl font-bold tabular-nums text-white">
                {item.value.toLocaleString()}
              </p>
              <p className="mt-1 text-xs text-slate-500">{item.detail}</p>
            </div>
          ))}
        </section>

        <p className="mt-8 text-center text-xs text-slate-500">
          Free to use. No sign-up required. Your text is not uploaded to a server.
        </p>
      </div>
    </main>
  );
}
