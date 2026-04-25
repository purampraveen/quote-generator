import QuoteScene from "@/app/components/quote-scene";
import { getRandomUnsplashSceneryUrl } from "@/lib/background";
import { getMotivationalQuote } from "@/lib/quote";

export default async function Home() {
  const initialQuote = await getMotivationalQuote();
  const initialBackgroundUrl = getRandomUnsplashSceneryUrl();

  return (
    <QuoteScene
      initialQuote={initialQuote}
      initialBackgroundUrl={initialBackgroundUrl}
    />
  );
}
