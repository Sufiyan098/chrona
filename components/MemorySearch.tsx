"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";

type SearchActivity = {
  id: string;
  source_name: string;
  window_title: string;
  category: string;
  source_url?: string | null;
};

type SearchProject = {
  id: string;
  title: string;
  description?: string | null;
  status?: string | null;
};

type SearchBookmark = {
  id: string;
  title?: string | null;
  url: string;
  category?: string | null;
};

type SearchSession = {
  id: string;
  title: string;
  project_id: string | null;
  source_name: string;
  activityCount: number;
  totalDuration: number;
};

type SearchResults = {
  activities: SearchActivity[];
  projects: SearchProject[];
  bookmarks: SearchBookmark[];
  sessions: SearchSession[];
};

type SuggestionApp = {
  name: string;
  url: string;
  iconUrl: string;
  nativeUrl?: string | null;
};

const tabs = ["All", "Apps", "Bookmarks", "AI Tools", "Tasks", "Notes"] as const;

const suggestionApps: SuggestionApp[] = [
  { name: "Notion", url: "https://www.notion.so", iconUrl: "https://www.google.com/s2/favicons?sz=128&domain=www.notion.so" },
  { name: "Figma", url: "https://www.figma.com", iconUrl: "https://www.google.com/s2/favicons?sz=128&domain=www.figma.com" },
  { name: "ChatGPT", url: "https://chat.openai.com", iconUrl: "https://www.google.com/s2/favicons?sz=128&domain=chat.openai.com" },
  { name: "VS Code", url: "https://code.visualstudio.com", iconUrl: "https://www.google.com/s2/favicons?sz=128&domain=code.visualstudio.com" },
  { name: "YouTube", url: "https://www.youtube.com", iconUrl: "https://www.google.com/s2/favicons?sz=128&domain=www.youtube.com" },
  { name: "GitHub", url: "https://github.com", iconUrl: "https://www.google.com/s2/favicons?sz=128&domain=github.com" },
  { name: "Canva", url: "https://www.canva.com", iconUrl: "https://www.google.com/s2/favicons?sz=128&domain=www.canva.com" },
  { name: "Linear", url: "https://linear.app", iconUrl: "https://www.google.com/s2/favicons?sz=128&domain=linear.app" },
];

const initialResults: SearchResults = {
  activities: [],
  projects: [],
  bookmarks: [],
  sessions: [],
};

function formatDuration(seconds: number) {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);

  if (hours > 0) {
    return `${hours}h ${minutes}m`;
  }

  return `${minutes}m`;
}

function sectionTitleForTab(tab: (typeof tabs)[number]) {
  switch (tab) {
    case "Apps":
      return "Apps";
    case "Bookmarks":
      return "Bookmarks";
    case "AI Tools":
      return "AI tools";
    case "Tasks":
      return "Tasks";
    case "Notes":
      return "Notes";
    default:
      return "Suggestions";
  }
}

export default function MemorySearch() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchResults>(initialResults);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<(typeof tabs)[number]>("All");
  const inputRef = useRef<HTMLInputElement>(null);

  const closePalette = () => {
    setOpen(false);
    setQuery("");
    setResults(initialResults);
    setLoading(false);
    setActiveTab("All");
  };

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const isShortcut = (event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k";

      if (isShortcut) {
        event.preventDefault();
        if (open) {
          closePalette();
        } else {
          setOpen(true);
        }
        return;
      }

      if (event.key === "Escape") {
        closePalette();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    if (open) {
      window.setTimeout(() => inputRef.current?.focus(), 0);
    }
  }, [open]);

  useEffect(() => {
    const trimmed = query.trim();

    if (!open || !trimmed) {
      return;
    }

    const timeout = window.setTimeout(async () => {
      setLoading(true);

      try {
        const response = await fetch("/api/search", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ query: trimmed }),
        });
        const data = (await response.json()) as SearchResults;
        setResults(data);
      } finally {
        setLoading(false);
      }
    }, 220);

    return () => window.clearTimeout(timeout);
  }, [open, query]);

  const totalResults = useMemo(
    () =>
      results.activities.length +
      results.projects.length +
      results.bookmarks.length +
      results.sessions.length,
    [results]
  );

  const visibleApps = suggestionApps;
  const showSuggestions = !query.trim();

  return (
    <div className="relative w-full">
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="flex h-14 w-full items-center gap-4 rounded-2xl border border-white/10 bg-black/40 px-4 text-left text-zinc-400 shadow-lg shadow-black/20 transition-colors hover:border-white/20 hover:bg-black/50"
      >
        <svg className="h-5 w-5 shrink-0 text-zinc-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-4.35-4.35M10 18a8 8 0 100-16 8 8 0 000 16z" />
        </svg>
        <span className="flex-1 text-sm sm:text-base">Search apps, tools, bookmarks, tasks...</span>
        <span className="rounded-xl border border-white/10 bg-white/5 px-3 py-1 text-xs text-zinc-300">Cmd K</span>
      </button>

      {open ? (
        <div
          className="fixed inset-0 z-50 bg-black/55 backdrop-blur-sm"
          onMouseDown={closePalette}
        >
          <div className="mx-auto mt-16 w-[min(92vw,980px)]" onMouseDown={(event) => event.stopPropagation()}>
            <div className="rounded-[30px] border border-white/10 bg-zinc-950/95 p-5 shadow-2xl shadow-black/50">
              <div className="flex items-center gap-4 rounded-[22px] border border-white/10 bg-black/30 px-4 py-3">
                <svg className="h-6 w-6 shrink-0 text-zinc-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-4.35-4.35M10 18a8 8 0 100-16 8 8 0 000 16z" />
                </svg>
                <input
                  ref={inputRef}
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search apps, tools, bookmarks, tasks..."
                  className="h-12 w-full bg-transparent text-lg text-white outline-none placeholder:text-zinc-500"
                />
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-zinc-300 transition-colors hover:bg-white/10 hover:text-white"
                >
                  Esc
                </button>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-3">
                {tabs.map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setActiveTab(tab)}
                    className={`rounded-xl px-5 py-2 text-sm transition-colors ${
                      activeTab === tab
                        ? "bg-white/10 text-white"
                        : "bg-white/5 text-zinc-300 hover:bg-white/8 hover:text-white"
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>

              {showSuggestions ? (
                <div className="mt-6">
                  <p className="mb-4 text-sm text-zinc-400">{sectionTitleForTab(activeTab)}</p>
                  <div className="grid grid-cols-4 gap-4 sm:grid-cols-6 xl:grid-cols-8">
                    {visibleApps.map((app) => (
                      <a
                        key={app.name}
                        href={app.nativeUrl || app.url}
                        target={app.nativeUrl ? "_self" : "_blank"}
                        rel={app.nativeUrl ? undefined : "noreferrer"}
                        className="group flex flex-col items-center gap-2 rounded-2xl p-2 text-center transition-transform hover:-translate-y-0.5"
                        title={app.name}
                      >
                        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/[0.05] shadow-inner shadow-black/30 ring-1 ring-white/10 transition-colors group-hover:bg-white/[0.08]">
                          <div
                            className="h-10 w-10 rounded-xl bg-center bg-cover"
                            style={{ backgroundImage: `url(${app.iconUrl})` }}
                            aria-hidden="true"
                          />
                        </div>
                        <span className="text-sm text-zinc-300">{app.name}</span>
                      </a>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="mt-6 space-y-5">
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-zinc-400">
                      {loading ? "Searching memory..." : `${totalResults} result${totalResults === 1 ? "" : "s"}`}
                    </p>
                  </div>

                  {results.sessions.length > 0 ? (
                    <section>
                      <h3 className="mb-3 text-sm font-medium text-zinc-400">Sessions</h3>
                      <div className="space-y-2">
                        {results.sessions.map((session) => (
                          <Link
                            key={session.id}
                            href={session.project_id ? `/projects/${session.project_id}` : "/dashboard"}
                            className="flex items-center justify-between rounded-2xl border border-white/8 bg-white/[0.03] px-4 py-3 transition-colors hover:border-blue-500/40"
                            onClick={() => setOpen(false)}
                          >
                            <div>
                              <p className="font-medium text-white">{session.title}</p>
                              <p className="text-xs text-zinc-500">{session.source_name}</p>
                            </div>
                            <div className="text-right text-xs text-zinc-400">
                              <p>{session.activityCount} items</p>
                              <p>{formatDuration(session.totalDuration)}</p>
                            </div>
                          </Link>
                        ))}
                      </div>
                    </section>
                  ) : null}

                  {results.activities.length > 0 ? (
                    <section>
                      <h3 className="mb-3 text-sm font-medium text-zinc-400">Activities</h3>
                      <div className="space-y-2">
                        {results.activities.map((activity) => (
                          <a
                            key={activity.id}
                            href={activity.source_url || "#"}
                            target={activity.source_url ? "_blank" : "_self"}
                            rel={activity.source_url ? "noreferrer" : undefined}
                            className="flex items-center justify-between rounded-2xl border border-white/8 bg-white/[0.03] px-4 py-3 transition-colors hover:border-blue-500/40"
                          >
                            <div>
                              <p className="font-medium text-white">{activity.source_name}</p>
                              <p className="text-xs text-zinc-500">{activity.window_title}</p>
                            </div>
                            <span className="rounded-full bg-zinc-900 px-2.5 py-1 text-xs text-zinc-300">
                              {activity.category}
                            </span>
                          </a>
                        ))}
                      </div>
                    </section>
                  ) : null}

                  {results.projects.length > 0 ? (
                    <section>
                      <h3 className="mb-3 text-sm font-medium text-zinc-400">Projects</h3>
                      <div className="space-y-2">
                        {results.projects.map((project) => (
                          <Link
                            key={project.id}
                            href={`/projects/${project.id}`}
                            className="flex items-center justify-between rounded-2xl border border-white/8 bg-white/[0.03] px-4 py-3 transition-colors hover:border-blue-500/40"
                            onClick={() => setOpen(false)}
                          >
                            <div>
                              <p className="font-medium text-white">{project.title}</p>
                              {project.description ? <p className="text-xs text-zinc-500">{project.description}</p> : null}
                            </div>
                            <span className="rounded-full bg-zinc-900 px-2.5 py-1 text-xs text-zinc-300">
                              {project.status || "Project"}
                            </span>
                          </Link>
                        ))}
                      </div>
                    </section>
                  ) : null}

                  {results.bookmarks.length > 0 ? (
                    <section>
                      <h3 className="mb-3 text-sm font-medium text-zinc-400">Bookmarks</h3>
                      <div className="space-y-2">
                        {results.bookmarks.map((bookmark) => (
                          <a
                            key={bookmark.id}
                            href={bookmark.url}
                            target="_blank"
                            rel="noreferrer"
                            className="flex items-center justify-between rounded-2xl border border-white/8 bg-white/[0.03] px-4 py-3 transition-colors hover:border-blue-500/40"
                          >
                            <div>
                              <p className="font-medium text-white">{bookmark.title || bookmark.url}</p>
                              <p className="text-xs text-zinc-500">{bookmark.url}</p>
                            </div>
                          </a>
                        ))}
                      </div>
                    </section>
                  ) : null}
                </div>
              )}
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
