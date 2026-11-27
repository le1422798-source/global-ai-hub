"use client";

import { useMemo, useState } from "react";

const CHARSETS = {
  uppercase: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
  lowercase: "abcdefghijklmnopqrstuvwxyz",
  numbers: "0123456789",
  symbols: "!@#$%^&*()-_=+[]{};:,.?/|~",
};

type CharacterSetKey = keyof typeof CHARSETS;

function secureRandomIndex(max: number) {
  const limit = Math.floor(256 / max) * max;
  const byte = new Uint8Array(1);

  do {
    crypto.getRandomValues(byte);
  } while (byte[0] >= limit);

  return byte[0] % max;
}

function createPassword(length: number, selected: CharacterSetKey[]) {
  const pool = selected.map((key) => CHARSETS[key]).join("");
  if (!pool) return "";

  const characters = Array.from(
    { length },
    () => pool[secureRandomIndex(pool.length)]
  );

  // Ensure every selected character group is represented when the length allows it.
  if (length >= selected.length) {
    selected.forEach((key, index) => {
      characters[index] = CHARSETS[key][secureRandomIndex(CHARSETS[key].length)];
    });

    for (let i = characters.length - 1; i > 0; i--) {
      const j = secureRandomIndex(i + 1);
      [characters[i], characters[j]] = [characters[j], characters[i]];
    }
  }

  return characters.join("");
}

export default function PasswordGeneratorPage() {
  const [length, setLength] = useState(16);
  const [selected, setSelected] = useState<CharacterSetKey[]>([
    "uppercase",
    "lowercase",
    "numbers",
    "symbols",
  ]);
  const [password, setPassword] = useState("");
  const [copied, setCopied] = useState(false);

  const options = useMemo(
    () => [
      { key: "uppercase" as const, label: "Uppercase letters (A–Z)" },
      { key: "lowercase" as const, label: "Lowercase letters (a–z)" },
      { key: "numbers" as const, label: "Numbers (0–9)" },
      { key: "symbols" as const, label: "Symbols (!@#$...)" },
    ],
    []
  );

  function toggleOption(key: CharacterSetKey) {
    setSelected((current) =>
      current.includes(key)
        ? current.filter((item) => item !== key)
        : [...current, key]
    );
    setCopied(false);
  }

  function generate() {
    if (selected.length === 0) return;
    setPassword(createPassword(length, selected));
    setCopied(false);
  }

  async function copyPassword() {
    if (!password) return;
    try {
      await navigator.clipboard.writeText(password);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  return (
    <main className="min-h-screen bg-slate-950 px-4 py-12 text-white">
      <div className="mx-auto max-w-3xl">
        <a
          href="/"
          className="inline-flex items-center gap-2 text-sm text-slate-400 transition hover:text-white"
        >
          <span aria-hidden="true">←</span> Back to Global AI Hub
        </a>

        <section className="mt-8 text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-cyan-400/20 bg-cyan-400/10 text-2xl">
            🔐
          </div>
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-cyan-300">
            Free Online Utility
          </p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">
            Password Generator
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-base leading-7 text-slate-400">
            Create a random password using the length and character types you choose.
          </p>
        </section>

        <section className="mt-10 rounded-3xl border border-slate-800 bg-slate-900/80 p-5 shadow-2xl shadow-black/20 sm:p-8">
          <div className="flex items-center justify-between gap-4">
            <label htmlFor="password-length" className="font-semibold text-slate-200">
              Password length
            </label>
            <span className="rounded-lg bg-slate-800 px-3 py-1.5 text-lg font-bold tabular-nums text-cyan-300">
              {length}
            </span>
          </div>

          <input
            id="password-length"
            type="range"
            min="8"
            max="64"
            value={length}
            onChange={(event) => setLength(Number(event.target.value))}
            className="mt-5 w-full accent-cyan-400"
          />
          <div className="mt-1 flex justify-between text-xs text-slate-500">
            <span>8 characters</span>
            <span>64 characters</span>
          </div>

          <div className="mt-8">
            <h2 className="font-semibold text-slate-200">Include character types</h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {options.map((option) => (
                <label
                  key={option.key}
                  className="flex cursor-pointer items-center gap-3 rounded-xl border border-slate-700 bg-slate-950/70 p-4 text-sm text-slate-300 transition hover:border-slate-500"
                >
                  <input
                    type="checkbox"
                    checked={selected.includes(option.key)}
                    onChange={() => toggleOption(option.key)}
                    className="h-4 w-4 accent-cyan-400"
                  />
                  {option.label}
                </label>
              ))}
            </div>
            {selected.length === 0 && (
              <p className="mt-3 text-sm text-rose-400">
                Select at least one character type.
              </p>
            )}
          </div>

          <button
            type="button"
            onClick={generate}
            disabled={selected.length === 0}
            className="mt-8 w-full rounded-xl bg-cyan-400 px-5 py-3.5 font-semibold text-slate-950 transition hover:bg-cyan-300 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Generate Password
          </button>

          <div className="mt-6">
            <label htmlFor="generated-password" className="text-sm font-semibold text-slate-200">
              Your password
            </label>
            <div className="mt-2 flex flex-col gap-3 sm:flex-row">
              <input
                id="generated-password"
                type="text"
                readOnly
                value={password}
                placeholder="Your generated password will appear here"
                className="min-w-0 flex-1 rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 font-mono text-sm text-cyan-200 outline-none placeholder:font-sans placeholder:text-slate-600"
              />
              <button
                type="button"
                onClick={copyPassword}
                disabled={!password}
                className="rounded-xl border border-slate-700 px-5 py-3 text-sm font-semibold text-slate-200 transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-40"
              >
                {copied ? "Copied!" : "Copy Password"}
              </button>
            </div>
          </div>
        </section>

        <p className="mt-8 text-center text-xs leading-6 text-slate-500">
          Passwords are generated in your browser and are not sent to a server.
          For important accounts, use a unique password and store it in a trusted password manager.
        </p>
      </div>
    </main>
  );
}
