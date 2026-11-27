"use client";

import { useState } from "react";
import { QRCodeSVG } from "qrcode.react";

export default function QRCodeGeneratorPage() {
  const [value, setValue] = useState("");
  const [qrValue, setQrValue] = useState("");

  function generateCode() {
    setQrValue(value.trim());
  }

  function clearAll() {
    setValue("");
    setQrValue("");
  }

  function downloadCode() {
    const svg = document.getElementById("generated-qr-code");
    if (!svg) return;

    const serializer = new XMLSerializer();
    const source = serializer.serializeToString(svg);
    const blob = new Blob([source], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "global-ai-hub-qr-code.svg";
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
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
            ▦
          </div>
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-cyan-300">
            Free Online Utility
          </p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">
            QR Code Generator
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-base leading-7 text-slate-400">
            Turn a website link or text into a QR code you can download and share.
          </p>
        </section>

        <section className="mt-10 rounded-3xl border border-slate-800 bg-slate-900/80 p-5 shadow-2xl shadow-black/20 sm:p-8">
          <label htmlFor="qr-input" className="text-sm font-semibold text-slate-200">
            Enter text or website URL
          </label>
          <textarea
            id="qr-input"
            value={value}
            onChange={(event) => setValue(event.target.value)}
            placeholder="https://example.com or type any text..."
            rows={4}
            className="mt-3 w-full resize-y rounded-2xl border border-slate-700 bg-slate-950 p-4 text-base leading-7 text-slate-100 outline-none transition placeholder:text-slate-600 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/10"
          />

          <div className="mt-4 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={generateCode}
              disabled={!value.trim()}
              className="rounded-xl bg-cyan-400 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Generate QR Code
            </button>
            <button
              type="button"
              onClick={clearAll}
              className="rounded-xl border border-slate-700 px-5 py-3 text-sm font-semibold text-slate-300 transition hover:bg-slate-800"
            >
              Clear
            </button>
          </div>
        </section>

        {qrValue && (
          <section className="mt-6 rounded-3xl border border-slate-800 bg-slate-900 p-6 text-center">
            <h2 className="text-lg font-semibold text-white">Your QR Code</h2>
            <p className="mt-2 break-all text-sm text-slate-400">{qrValue}</p>
            <div className="mx-auto mt-6 inline-block rounded-2xl bg-white p-5">
              <QRCodeSVG
                id="generated-qr-code"
                value={qrValue}
                size={240}
                level="H"
                includeMargin
              />
            </div>
            <div className="mt-6">
              <button
                type="button"
                onClick={downloadCode}
                className="rounded-xl bg-cyan-400 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300"
              >
                Download QR Code (SVG)
              </button>
            </div>
          </section>
        )}

        <p className="mt-8 text-center text-xs leading-6 text-slate-500">
          QR codes are generated in your browser. Your text is not sent to a QR-code server.
        </p>
      </div>
    </main>
  );
}
