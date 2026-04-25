const localFallbacks = [
  "Push yourself, because no one else is going to do it for you.",
  "Discipline is choosing between what you want now and what you want most.",
  "The best time to start was yesterday. The next best time is now.",
];

export async function getMotivationalQuote() {
  try {
    const quoteResponse = await fetch(
      "https://api.quotable.io/random?tags=motivational",
      {
        next: { revalidate: 0 },
        cache: "no-store",
      }
    );

    if (quoteResponse.ok) {
      const data = await quoteResponse.json();
      return {
        quote: data.content,
        author: data.author || "Unknown",
      };
    }
  } catch {
    // Fall through to fallback providers.
  }

  try {
    const zenResponse = await fetch("https://zenquotes.io/api/random", {
      next: { revalidate: 0 },
      cache: "no-store",
    });

    if (zenResponse.ok) {
      const data = await zenResponse.json();
      if (Array.isArray(data) && data.length > 0) {
        return {
          quote: data[0].q,
          author: data[0].a || "Unknown",
        };
      }
    }
  } catch {
    // Final fallback handled below.
  }

  const randomQuote =
    localFallbacks[Math.floor(Math.random() * localFallbacks.length)];

  return {
    quote: randomQuote,
    author: "Unknown",
  };
}
