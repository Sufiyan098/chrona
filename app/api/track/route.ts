import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { createMemory } from "@/lib/memory";
import { SupabaseClient } from "@supabase/supabase-js";

function categorize(url: string) {
  if (url.includes("youtube")) return "Study";
  if (url.includes("coursera")) return "Study";
  if (url.includes("github")) return "Development";
  if (url.includes("chat.openai")) return "AI Tool";
  if (url.includes("canva")) return "Design";
  if (url.includes("figma")) return "Design";
  return "General";
}

function isDistracting(url: string) {
  const distractingSites = [
    "instagram",
    "twitter",
    "x.com",
    "facebook",
    "reddit",
    "tiktok",
    "netflix",
  ];

  return distractingSites.some((site) => url.includes(site));
}

async function detectProject(supabase: SupabaseClient, url: string) {
  const { data: projects } = await supabase
    .from("projects")
    .select("*");
  
  if (!projects) return null;
  
  for (const project of projects) {
    if (
      url.toLowerCase().includes(project.title.toLowerCase()) ||
      project.category.toLowerCase() === "development"
    ) {
      return project.id;
    }
  }
  return null;
}

export async function POST(req: Request) {
  const supabase = await createClient();

  const body = await req.json();
  const category = categorize(body.source_url);
  const distracting = isDistracting(body.source_url);
  
  // Smart project detection
  const projectId = await detectProject(supabase, body.source_url);

  await supabase.from("activities").insert([
    {
      source_type: "browser",
      source_name: body.source_name,
      source_url: body.source_url,
      window_title: body.source_name,
      duration: body.duration || 0,
      category,
      focus_break: distracting,
      project_id: projectId || body.project_id || null,
      started_at: new Date(),
      ended_at: new Date(),
    },
  ]);

  await createMemory({
    supabase,
    user_id: body.user_id,
    project_id: projectId || body.project_id || null,
    memory_type: "activity",
    title: body.source_name,
    description: body.window_title,
    source_name: body.source_name,
    source_url: body.source_url,
    metadata: {
      duration: body.duration,
      category,
    },
    importance: 40,
  });

  return NextResponse.json({ success: true }, {
    headers: { "Access-Control-Allow-Origin": "*" },
  });
}
