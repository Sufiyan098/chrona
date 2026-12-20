import Link from "next/link";

import CreateProject from "@/components/CreateProject";
import { createClient } from "@/lib/supabase/server";

export default async function ProjectsPage() {
  const supabase = await createClient();

  const { data: projects } = await supabase.from("projects").select("*");

  const projectCount = projects?.length || 0;
  const activeCount = projects?.filter((project) => project.status === "active").length || 0;

  return (
    <main className="min-h-screen bg-[#09090b] text-white">
      <header className="border-b border-white/8 bg-black/20 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-4">
            <Link href="/" className="text-sm text-zinc-400 transition-colors hover:text-white">
              {"<-"} Home
            </Link>
            <div>
              <p className="text-xs uppercase tracking-[0.24em] text-zinc-500">Workspace</p>
              <h1 className="text-2xl font-semibold">Projects</h1>
            </div>
          </div>
          <Link
            href="/dashboard"
            className="rounded-xl border border-zinc-800 bg-zinc-900 px-4 py-2 text-sm transition-colors hover:border-zinc-700"
          >
            Open Dashboard
          </Link>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-6 py-8">
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="rounded-[24px] border border-zinc-800 bg-zinc-950/90 p-4">
            <p className="text-xs uppercase tracking-[0.24em] text-zinc-500">Projects</p>
            <p className="mt-3 text-3xl font-semibold">{projectCount}</p>
          </div>
          <div className="rounded-[24px] border border-zinc-800 bg-zinc-950/90 p-4">
            <p className="text-xs uppercase tracking-[0.24em] text-zinc-500">Active</p>
            <p className="mt-3 text-3xl font-semibold">{activeCount}</p>
          </div>
          <div className="rounded-[24px] border border-zinc-800 bg-zinc-950/90 p-4">
            <p className="text-xs uppercase tracking-[0.24em] text-zinc-500">Status</p>
            <p className="mt-3 text-3xl font-semibold">Ready</p>
          </div>
        </div>

        <div className="mt-8 grid gap-6 xl:grid-cols-[360px_minmax(0,1fr)]">
          <div className="rounded-[28px] border border-zinc-800 bg-zinc-950/90 p-5 shadow-xl shadow-black/20">
            <h2 className="text-lg font-semibold">Create Project</h2>
            <p className="mt-1 text-sm text-zinc-500">Capture a workspace and link it to your memory stack.</p>
            <div className="mt-5">
              <CreateProject />
            </div>
          </div>

          <div className="rounded-[28px] border border-zinc-800 bg-zinc-950/90 p-5 shadow-xl shadow-black/20">
            <div className="mb-4 flex items-center justify-between gap-4">
              <div>
                <h2 className="text-lg font-semibold">Project Library</h2>
                <p className="text-sm text-zinc-500">Track workspaces, memory, and resume points.</p>
              </div>
            </div>

            {projects && projects.length > 0 ? (
              <div className="grid gap-4 lg:grid-cols-2">
                {projects.map((project) => (
                  <Link
                    key={project.id}
                    href={`/projects/${project.id}`}
                    className="group rounded-2xl border border-zinc-800 bg-white/[0.03] p-4 transition-colors hover:border-blue-500/40"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="min-w-0">
                        <h3 className="truncate text-lg font-semibold">{project.title}</h3>
                        <p className="mt-1 line-clamp-2 text-sm text-zinc-500">
                          {project.description || "No description yet."}
                        </p>
                      </div>
                      <span className="rounded-full bg-zinc-900 px-2.5 py-1 text-xs text-zinc-300">
                        {project.status || "draft"}
                      </span>
                    </div>

                    <div className="mt-4 flex items-center gap-2">
                      <span className="rounded-full bg-zinc-900 px-2.5 py-1 text-xs text-zinc-400">
                        {project.category || "general"}
                      </span>
                      <span className="text-xs text-zinc-600 transition-colors group-hover:text-blue-300">
                        Open project {"->"}
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="rounded-2xl border border-dashed border-zinc-800 bg-zinc-950/70 px-6 py-12 text-center">
                <h3 className="text-xl font-semibold">No projects yet</h3>
                <p className="mt-2 text-zinc-500">Create your first workspace to start linking activity and resume state.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
