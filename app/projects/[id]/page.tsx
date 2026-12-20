import Link from "next/link";

import ResumeProject from "@/components/ResumeProject";
import { createClient } from "@/lib/supabase/server";

export default async function ProjectDetail({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const supabase = await createClient();

  const { data: project } = await supabase
    .from("projects")
    .select("*")
    .eq("id", id)
    .single();

  const { data: activities } = await supabase
    .from("activities")
    .select("*")
    .eq("project_id", id);

  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);

    if (hours > 0) {
      return `${hours}h ${mins}m`;
    }

    return `${mins}m`;
  };

  const totalTime = activities?.reduce((sum, activity) => sum + (activity.duration || 0), 0) || 0;

  return (
    <main className="min-h-screen bg-[#0a0a0a] p-8 text-white">
      <div className="mx-auto max-w-4xl">
        <div className="mb-8">
          <Link
            href="/projects"
            className="mb-4 flex items-center gap-2 text-sm text-zinc-500 transition-colors hover:text-white"
          >
            {"<-"} Back to Projects
          </Link>
          <h1 className="text-3xl font-bold">{project?.title}</h1>
          {project?.description && <p className="mt-2 text-zinc-400">{project.description}</p>}
          <div className="mt-4 flex items-center gap-4">
            <span className="rounded-lg border border-zinc-800 bg-zinc-900 px-3 py-1 text-sm text-zinc-300">
              {project?.category}
            </span>
            <span className="rounded-lg bg-green-500/20 px-3 py-1 text-sm text-green-400">
              {project?.status}
            </span>
            <span className="rounded-lg bg-blue-500/20 px-3 py-1 text-sm text-blue-400">
              {formatTime(totalTime)} tracked
            </span>
          </div>
          <div className="mt-6">
            <ResumeProject projectId={project?.id || id} />
          </div>
        </div>

        <h2 className="mb-4 text-xl font-semibold">Activity History</h2>

        {activities && activities.length > 0 ? (
          <div className="space-y-3">
            {activities.map((activity) => (
              <div
                key={activity.id}
                className="flex items-center justify-between rounded-xl border border-zinc-800 bg-zinc-900 p-4"
              >
                <div>
                  <h3 className="font-medium">{activity.source_name}</h3>
                  <p className="text-sm text-zinc-500">{activity.source_url}</p>
                  <span className="mt-2 inline-block rounded-md bg-zinc-800 px-2 py-0.5 text-xs text-zinc-400">
                    {activity.category}
                  </span>
                </div>
                <div className="text-right">
                  <span className="text-lg font-semibold text-blue-400">
                    {formatTime(activity.duration || 0)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-8 text-center">
            <p className="text-zinc-500">No activities linked to this project yet</p>
            <p className="mt-1 text-sm text-zinc-600">Start tracking time with a project selected</p>
          </div>
        )}
      </div>
    </main>
  );
}
