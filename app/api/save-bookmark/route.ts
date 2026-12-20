import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { createMemory } from "@/lib/memory";

export async function POST(req: Request) {
  const supabase = await createClient();

  const body = await req.json();

  await supabase.from("bookmarks").insert([
    {
      title: body.source_name,
      url: body.source_url,
      category: body.category,
      reason: "Suggested by Chrona",
      saved_from_activity: body.id,
    },
  ]);

  await createMemory({
    supabase,
    user_id: body.user_id,
    memory_type: "bookmark",
    title: body.title,
    description: body.reason,
    source_name: body.title,
    source_url: body.url,
    importance: 70,
  });

  return NextResponse.json({
    success: true,
  });
}