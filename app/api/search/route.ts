import { NextResponse } from "next/server";

import { createClient } from "@/lib/supabase/server";

type Activity = {
  id: string;
  source_name: string;
  window_title: string;
  category: string;
  duration: number;
  created_at: string;
  project_id: string | null;
};

type SessionResult = {
  id: string;
  title: string;
  project_id: string | null;
  source_name: string;
  activityCount: number;
  totalDuration: number;
  lastActivityAt: string;
};

function buildSessionResults(activities: Activity[]): SessionResult[] {
  const sessions = new Map<string, SessionResult>();

  activities.forEach((activity) => {
    const dateKey = activity.created_at?.slice(0, 10) || "unknown-date";
    const sessionKey = `${dateKey}-${activity.project_id || activity.source_name}`;
    const existing = sessions.get(sessionKey);

    if (existing) {
      existing.activityCount += 1;
      existing.totalDuration += activity.duration || 0;
      if (activity.created_at > existing.lastActivityAt) {
        existing.lastActivityAt = activity.created_at;
      }
      return;
    }

    sessions.set(sessionKey, {
      id: sessionKey,
      title: activity.project_id ? "Project session" : activity.source_name,
      project_id: activity.project_id,
      source_name: activity.source_name,
      activityCount: 1,
      totalDuration: activity.duration || 0,
      lastActivityAt: activity.created_at,
    });
  });

  return Array.from(sessions.values()).sort((a, b) => b.lastActivityAt.localeCompare(a.lastActivityAt));
}

export async function POST(req: Request) {
  const supabase = await createClient();

  const { query } = await req.json();
  const searchQuery = typeof query === "string" ? query.trim() : "";

  if (!searchQuery) {
    return NextResponse.json({
      activities: [],
      projects: [],
      bookmarks: [],
      sessions: [],
    });
  }

  const activityMatch = supabase
    .from("activities")
    .select("*")
    .or(
      `source_name.ilike.%${searchQuery}%,window_title.ilike.%${searchQuery}%,category.ilike.%${searchQuery}%`
    )
    .order("created_at", { ascending: false })
    .limit(20);

  const projectMatch = supabase
    .from("projects")
    .select("*")
    .ilike("title", `%${searchQuery}%`)
    .limit(10);

  const bookmarkMatch = supabase
    .from("bookmarks")
    .select("*")
    .or(`title.ilike.%${searchQuery}%,url.ilike.%${searchQuery}%,category.ilike.%${searchQuery}%`)
    .limit(10);

  const [{ data: activities }, { data: projects }, { data: bookmarks }] = await Promise.all([
    activityMatch,
    projectMatch,
    bookmarkMatch,
  ]);

  const sessions = buildSessionResults((activities || []) as Activity[]);

  return NextResponse.json({
    activities: activities || [],
    projects: projects || [],
    bookmarks: bookmarks || [],
    sessions,
  });
}
