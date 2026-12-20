import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { createMemory } from "@/lib/memory";

export async function POST(req: Request) {
  const supabase = await createClient();

  const {
    session_id,
  } = await req.json();

  const ended = new Date();

  const { data: session } = await supabase
    .from("sessions")
    .select("*")
    .eq("id", session_id)
    .single();

  if (!session) {
    return NextResponse.json(
      { error: "Session not found" },
      { status: 404 }
    );
  }

  const started = new Date(session.started_at);
  const duration = Math.floor(
    (ended.getTime() - started.getTime()) / 1000
  );

  const { data, error } = await supabase
    .from("sessions")
    .update({
      ended_at: ended,
      duration,
    })
    .eq("id", session_id)
    .select()
    .single();

  if (error) {
    return NextResponse.json(error, { status: 500 });
  }

  await createMemory({
    supabase,
    user_id: session.user_id,
    project_id: session.project_id,
    memory_type: "session",
    title: session.title,
    description: "Completed work session",
    importance: 85,
  });

  return NextResponse.json(data);
}