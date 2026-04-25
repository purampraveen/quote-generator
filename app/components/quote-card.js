"use client";

import { useState } from "react";

export default function QuoteCard({ initialQuote, onQuoteRefresh }) {
  const [quote, setQuote] = useState(initialQuote.quote);
  const [author, setAuthor] = useState(initialQuote.author);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchQuote = async () => {
    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/quote", { cache: "no-store" });
      if (!response.ok) {
        throw new Error("Could not fetch quote.");
      }

      const data = await response.json();
      setQuote(data.quote);
      setAuthor(data.author || "Unknown");
      onQuoteRefresh?.();
    } catch {
      setError("Failed to load a quote. Please try again.");
      setQuote("Small progress every day adds up to big results.");
      setAuthor("Unknown");
      onQuoteRefresh?.();
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full rounded-2xl border border-white/40 bg-white/85 p-8 shadow-lg backdrop-blur-sm">
      <p className="mb-2 text-xs uppercase tracking-[0.2em] text-slate-500">
        Daily motivation
      </p>
      <h1 className="mb-8 text-2xl font-semibold">Random Quote Generator</h1>

      <blockquote className="min-h-28">
        <p className="text-lg leading-relaxed">&quot;{quote}&quot;</p>
        <footer className="mt-4 text-sm text-slate-600">- {author}</footer>
      </blockquote>

      {error ? <p className="mt-4 text-sm text-red-600">{error}</p> : null}

      <button
        type="button"
        onClick={fetchQuote}
        disabled={loading}
        className="mt-8 inline-flex items-center rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-slate-700 disabled:cursor-not-allowed disabled:opacity-70"
      >
        {loading ? "Refreshing..." : "New Quote"}
      </button>
    </div>
  );
}
