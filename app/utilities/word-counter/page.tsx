
"use client";

import { useState } from "react";
import Link from "next/link";

export default function WordCounterPage() {
  const [text, setText] = useState("");

  const words = text.trim() ? text.trim().split(/\s+/).length : 0;
  const characters = text.length;
  const charactersNoSpaces = text.replace(/\s/g, "").length;
  const sentences = text.trim()
    ? text.split(/[.!?]+/).filter((s) => s.trim()).length
    : 0;
  const paragraphs = text.trim()
    ? text.split(/\n+/).filter((p) => p.trim()).length
    : 0;
  const readingTime = Math.ceil(words / 200);

  const stats = [
    { label: "Words", value: words },
    { label: "Characters", value: characters },
    { label: "Characters (no spaces)", value: charactersNoSpaces },
    { label: "Sentences", value: sentences },
    { label: "Paragraphs", value: paragraphs },
    { label: "Reading time", value: `${readingTime} min` },
  ];

  return (
    <main className="min-h-screen bg-slate-950 text-white px-5 py-10">
      <div className="max-w-5xl mx-auto">
        <Link href="/" className="text-cyan-400 hover:text-cyan-300 text-sm">
          ← Back to Home
        </Link>

        <div className="text-center mt-12 mb-10">
          <div className="text-5xl mb-4">📝</div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Free Word Counter
          </h1>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Count words, characters, sentences and paragraphs instantly.
            A simple and free online writing tool.
          </p>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 md:p-7">
          <label className="block text-sm font-medium mb-3">
            Enter or paste your text
          </label>

          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Start typing or paste your text here..."
            className="w-full h-64 bg-slate-950 border border-slate-700 rounded-xl p-5 text-white placeholder-slate-500 outline-none focus:border-cyan-500 resize-y"
          />

          <div className="flex flex-wrap justify-between gap-3 mt-4">
            <span className="text-sm text-slate-400">
              Live counting enabled
            </span>
            <button
              onClick={() => setText("")}
              className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-sm"
            >
              Clear Text
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-6">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="bg-slate-900 border border-slate-800 rounded-xl p-5"
            >
              <p className="text-sm text-slate-400 mb-2">{stat.label}</p>
              <p className="text-2xl md:text-3xl font-bold text-cyan-400">
                {stat.value}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-10 text-center text-sm text-slate-500">
          Your text is processed in your browser and is not sent to a server.
        </div>
      </div>
    </main>
  );
}
