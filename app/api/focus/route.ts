import { NextResponse } from "next/server";

import { createClient } from "@/lib/supabase/server";

export async function GET() {
  const supabase = await createClient();

  const { data: activities } = await supabase.from("activities").select("*");

  const distractions = activities?.filter((activity) => activity.focus_break) || [];

  const distractionTime = distractions.reduce(
    (accumulator, activity) => accumulator + (activity.duration || 0),
    0
  );

  return NextResponse.json({
    distractionCount: distractions.length,
    distractionTime,
  });
}
