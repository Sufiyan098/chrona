import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { searchMemories } from "@/lib/memory";

export async function GET() {
  const supabase = await createClient();

  // Get the authenticated user
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    return NextResponse.json(
      { error: "Unauthorized" },
      { status: 401 }
    );
  }

  const results = await searchMemories("How did I use Supabase?", {
    user_id: user.id,
    limit: 5,
  });

  return NextResponse.json({
    query: "How did I use Supabase?",
    results: results.map((r) => ({
      title: r.title,
      description: r.description,
      similarity: r.similarity,
    })),
  });
}