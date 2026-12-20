import { SupabaseClient } from "@supabase/supabase-js";
import { createMemory } from "@/lib/memory";

type Activity = {
  source_name: string;
  source_url?: string | null;
  window_title?: string | null;
  category?: string | null;
  duration?: number | null;
};

function formatDuration(seconds: number) {
  const hours = Math.floor(seconds / 3600);
  const mins = Math.floor((seconds % 3600) / 60);

  if (hours > 0) {
    return `${hours}h ${mins}m`;
  }

  return `${mins}m`;
}

export async function summarizeActivities({
  supabase,
  user_id,
  project_id,
  activities,
}: {
  supabase: SupabaseClient;
  user_id: string;
  project_id?: string | null;
  activities: Activity[];
}) {
  if (activities.length === 0) {
    return;
  }

  const totalTime = activities.reduce(
    (sum, activity) => sum + (activity.duration || 0),
    0
  );

  const appSummary = activities
    .map(
      (activity) =>
        `• ${activity.source_name} (${formatDuration(
          activity.duration || 0
        )})`
    )
    .join("\n");

  const description = `Worked for ${formatDuration(totalTime)}

Applications Used:
${appSummary}`;

  return createMemory({
    supabase,
    user_id,
    project_id,
    memory_type: "activity_summary",
    title: "Work Session",
    description,
    importance: 80,
  });
}