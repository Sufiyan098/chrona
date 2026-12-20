import { NextResponse } from "next/server";

import { createClient } from "@/lib/supabase/server";

export async function GET() {
  const supabase = await createClient();

  const { data } = await supabase
    .from("dock_apps")
    .select("*")
    .order("pinned", { ascending: false })
    .order("created_at");

  return NextResponse.json(data || []);
}

export async function POST(req: Request) {
  const supabase = await createClient();

  const body = await req.json();
  const dockApp = {
    name: body.name,
    url: body.url,
    icon: body.icon,
    pinned: body.pinned ?? true,
    ...(typeof body.native_url === "string" && body.native_url.trim()
      ? { native_url: body.native_url.trim() }
      : {}),
  };

  await supabase.from("dock_apps").insert([dockApp]);

  return NextResponse.json({
    success: true,
  });
}
