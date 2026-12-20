import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

import { createClient } from "@/lib/supabase/server";

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const supabase = await createClient();

  const { id } = await params;

  const { data: activities } = await supabase
    .from("activities")
    .select("*")
    .eq("project_id", id)
    .order("created_at", { ascending: false })
    .limit(5);

  return NextResponse.json({
    resume: activities || [],
  });
}
