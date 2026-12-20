import { NextResponse } from "next/server";
import { generateEmbedding } from "@/lib/ai/embeddings";

export async function GET() {
  const embedding = await generateEmbedding(
    "I studied Python generators today."
  );

  return NextResponse.json({
    dimensions: embedding.length,
    sample: embedding.slice(0, 10),
  });
}