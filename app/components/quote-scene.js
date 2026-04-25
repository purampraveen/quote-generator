"use client";

import { useState } from "react";
import QuoteCard from "@/app/components/quote-card";
import { getRandomUnsplashSceneryUrl } from "@/lib/background";

export default function QuoteScene({ initialQuote, initialBackgroundUrl }) {
  const [backgroundUrl, setBackgroundUrl] = useState(initialBackgroundUrl);

  const handleQuoteRefresh = () => {
    setBackgroundUrl(getRandomUnsplashSceneryUrl());
  };

  return (
    <main
      className="min-h-screen bg-slate-100 bg-cover bg-center bg-no-repeat text-slate-900"
      style={{
        backgroundImage: `linear-gradient(rgba(15, 23, 42, 0.4), rgba(15, 23, 42, 0.45)), url('${backgroundUrl}')`,
      }}
    >
      <section className="mx-auto flex min-h-screen w-full max-w-2xl items-center justify-center px-6">
        <QuoteCard
          initialQuote={initialQuote}
          onQuoteRefresh={handleQuoteRefresh}
        />
      </section>
    </main>
  );
}
