import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { chat } from "@/lib/ai/chat";

export async function POST(req: Request) {
  const supabase = await createClient();

  const { message } = await req.json();

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user) {
    return NextResponse.json(
      { reply: "Unauthorized" },
      { status: 401 }
    );
  }

  const reply = await chat(user.id, message);

  return NextResponse.json({ reply });
}