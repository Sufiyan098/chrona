import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function GET() {
  const supabase = await createClient();

  const { data: activities } = await supabase
    .from("activities")
    .select("*");

  const suggestions =
    activities?.filter(
      (activity) =>
        activity.duration > 300 ||
        ["Study", "Development", "AI Tool"].includes(activity.category)
    ) || [];

  return NextResponse.json({
    suggestions,
  });
}