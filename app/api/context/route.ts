import { NextResponse } from "next/server";
import { getUserContext } from "@/services/context.service";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const userId = searchParams.get("userId");

  if (!userId) {
    return NextResponse.json(
      { error: "Missing userId" },
      { status: 400 }
    );
  }

  try {
    const memories = await getUserContext(userId);
    return NextResponse.json({
      latest: memories[0] || null,
      recent: memories,
    });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to load context" },
      { status: 500 }
    );
  }
}