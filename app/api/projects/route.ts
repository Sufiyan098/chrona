import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { createMemory } from "@/lib/memory";
import { summarizeActivities } from "@/lib/ai/activitySummarizer";

export async function POST(req: Request) {
  const supabase = await createClient();
  const body = await req.json();

  // Step 5: Get the authenticated user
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

  // Step 6: Update the insert with user_id
  const { data, error } = await supabase.from("projects").insert([
    {
      user_id: user.id,
      title: body.title,
      description: body.description,
      category: body.category,
      status: "active",
    },
  ]).select().single();

  if (error) {
    console.error("Project insert error:", error);
    return NextResponse.json(error, { status: 500 });
  }

  // Step 7: Update createMemory to use user.id
  const memoryResult = await createMemory({
    supabase,
    user_id: user.id,
    project_id: data.id,
    memory_type: "project",
    title: body.title,
    description: body.description,
    importance: 90,
  });

  console.log(memoryResult);

  await summarizeActivities({
    supabase,
    user_id: user.id,
    project_id: data.id,
    activities: [
      {
        source_name: "VS Code",
        category: "Development",
        duration: 3600,
      },
      {
        source_name: "GitHub",
        category: "Development",
        duration: 900,
      },
      {
        source_name: "Python Docs",
        category: "Learning",
        duration: 1200,
      },
    ],
  });

  return NextResponse.json({
    success: true,
  });
}