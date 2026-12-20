import { NextResponse } from "next/server";

import { createClient } from "@/lib/supabase/server";

type Activity = {
  duration: number | null;
  category: string | null;
  focus_break: boolean | null;
  project_id: string | null;
};

type Project = {
  id: string;
  title: string | null;
};

function formatDuration(seconds: number) {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);

  if (hours > 0) {
    return `${hours}h ${minutes}m`;
  }

  if (minutes > 0) {
    return `${minutes}m`;
  }

  return `${seconds}s`;
}

export async function GET(request: Request) {
  const supabase = await createClient();

  const requestUrl = new URL(request.url);
  const today = requestUrl.searchParams.get("date") || new Date().toISOString().split("T")[0];

  const { data: activities } = await supabase
    .from("activities")
    .select("*")
    .gte("created_at", `${today}T00:00:00`)
    .lte("created_at", `${today}T23:59:59`);

  if (!activities || activities.length === 0) {
    return NextResponse.json({
      summary: "No activity today.",
      breakdown: {},
      productivityScore: 0,
      topProject: null,
      distractions: 0,
      totalTime: 0,
    });
  }

  const typedActivities = activities as Activity[];
  const totalTime = typedActivities.reduce((accumulator, activity) => accumulator + (activity.duration || 0), 0);
  const distractions = typedActivities.filter((activity) => activity.focus_break).length;

  const categoryMap: Record<string, number> = {};
  const projectMap: Record<string, number> = {};

  typedActivities.forEach((activity) => {
    const duration = activity.duration || 0;
    const category = activity.category || "Unknown";
    const projectKey = activity.project_id || "unassigned";

    categoryMap[category] = (categoryMap[category] || 0) + duration;
    projectMap[projectKey] = (projectMap[projectKey] || 0) + duration;
  });

  const topCategory = Object.entries(categoryMap).sort((left, right) => right[1] - left[1])[0];
  const topProjectId = Object.entries(projectMap).sort((left, right) => right[1] - left[1])[0]?.[0] || null;

  const { data: projectRows } = topProjectId && topProjectId !== "unassigned"
    ? await supabase.from("projects").select("id,title").eq("id", topProjectId)
    : { data: null };

  const topProject = (projectRows as Project[] | null)?.[0]?.title || "No project";

  const productiveTime = typedActivities.reduce((accumulator, activity) => {
    if (["Study", "Development", "AI Tool", "Design"].includes(activity.category || "")) {
      return accumulator + (activity.duration || 0);
    }

    return accumulator;
  }, 0);

  const productivityScore = totalTime > 0 ? Math.round((productiveTime / totalTime) * 100) : 0;

  const summary = `You worked for ${formatDuration(totalTime)} today.
Main focus: ${topCategory?.[0] || "Unknown"}.
Dominant project: ${topProject}.
Distractions: ${distractions}.
`;

  return NextResponse.json({
    summary,
    breakdown: categoryMap,
    productivityScore,
    topProject,
    distractions,
    totalTime,
  });
}
