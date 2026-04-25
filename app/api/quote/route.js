import { NextResponse } from "next/server";
import { getMotivationalQuote } from "@/lib/quote";

export async function GET() {
  const quote = await getMotivationalQuote();
  return NextResponse.json(quote);
}
