import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function POST(req: Request) {
  const supabase = await createClient();

  const {
    user_id,
    project_id,
    title,
  } = await req.json();

  const { data, error } = await supabase
    .from("sessions")
    .insert({
      user_id,
      project_id,
      title,
      started_at: new Date(),
    })
    .select()
    .single();

  if (error) {
    return NextResponse.json(error, { status: 500 });
  }

  return NextResponse.json(data);
}