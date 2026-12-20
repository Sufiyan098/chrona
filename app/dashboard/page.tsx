"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";

import AppDock from "@/components/AppDock";
import Calendar from "@/components/Calendar";
import DailySummary from "@/components/DailySummary";
import ChronaChat from "@/components/ChronaChat";
import MemorySearch from "@/components/MemorySearch";
import FocusMode from "@/components/FocusMode";
import WeeklySummary from "@/components/WeeklySummary";
import Timeline from "@/components/Timeline";
import { createClient } from "@/lib/supabase/browser";

const supabase = createClient();

interface Activity {
  id: string;
  duration: number;
  source_name: string;
  window_title: string;
  category: string;
  focus_break?: boolean;
  source_url?: string | null;
  created_at: string;
}

interface SummaryData {
  summary?: string;
  topProject?: string | null;
  productivityScore?: number;
  distractions?: number;
  totalTime?: number;
}

type NavItem = {
  label: string;
  href: string;
  icon: "home" | "timeline" | "calendar" | "chat" | "bookmarks" | "tasks";
};

type CategoryItem = {
  label: string;
  icon: "code" | "design" | "ai" | "research" | "study" | "personal";
};

const navItems: NavItem[] = [
  { label: "Dashboard", href: "/dashboard", icon: "home" },
  { label: "Timeline", href: "/dashboard", icon: "timeline" },
  { label: "Calendar", href: "/dashboard", icon: "calendar" },
  { label: "AI Chat", href: "/dashboard", icon: "chat" },
  { label: "Bookmarks", href: "/bookmarks", icon: "bookmarks" },
  { label: "Tasks", href: "/projects", icon: "tasks" },
];

const categories: CategoryItem[] = [
  { label: "Development", icon: "code" },
  { label: "Design", icon: "design" },
  { label: "AI Tools", icon: "ai" },
  { label: "Research", icon: "research" },
  { label: "Study", icon: "study" },
  { label: "Personal", icon: "personal" },
];

function formatTime(seconds: number) {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const remainingSeconds = seconds % 60;

  if (hours > 0) {
    return `${hours}h ${minutes}m`;
  }

  if (minutes > 0) {
    return `${minutes}m ${remainingSeconds}s`;
  }

  return `${remainingSeconds}s`;
}

function formatClock(dateValue: string) {
  return new Intl.DateTimeFormat("en-US", {
    hour: "numeric",
    minute: "2-digit",
  }).format(new Date(dateValue));
}

function formatLongDate(dateValue: string) {
  return new Intl.DateTimeFormat("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  }).format(new Date(dateValue));
}

function logoUrlFor(name: string) {
  const normalized = name.toLowerCase();

  if (normalized.includes("figma")) return "https://www.google.com/s2/favicons?sz=128&domain=www.figma.com";
  if (normalized.includes("chatgpt") || normalized.includes("gpt")) return "https://www.google.com/s2/favicons?sz=128&domain=chat.openai.com";
  if (normalized.includes("vscode") || normalized.includes("vs code")) return "https://www.google.com/s2/favicons?sz=128&domain=code.visualstudio.com";
  if (normalized.includes("github")) return "https://www.google.com/s2/favicons?sz=128&domain=github.com";
  if (normalized.includes("canva")) return "https://www.google.com/s2/favicons?sz=128&domain=www.canva.com";
  if (normalized.includes("linear")) return "https://www.google.com/s2/favicons?sz=128&domain=linear.app";
  if (normalized.includes("youtube")) return "https://www.google.com/s2/favicons?sz=128&domain=www.youtube.com";
  if (normalized.includes("notion")) return "https://www.google.com/s2/favicons?sz=128&domain=www.notion.so";
  if (normalized.includes("coursera")) return "https://www.google.com/s2/favicons?sz=128&domain=www.coursera.org";
  if (normalized.includes("spotify")) return "https://www.google.com/s2/favicons?sz=128&domain=open.spotify.com";
  if (normalized.includes("ollama")) return "https://www.google.com/s2/favicons?sz=128&domain=ollama.com";

  return null;
}

function DashboardIcon({
  kind,
  className = "h-5 w-5",
}: {
  kind: NavItem["icon"] | CategoryItem["icon"];
  className?: string;
}) {
  switch (kind) {
    case "home":
      return (
        <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
        </svg>
      );
    case "timeline":
      return (
        <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 19V5m4 14v-6m4 6V8m4 11V4m4 15v-9" />
        </svg>
      );
    case "calendar":
      return (
        <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 2v4M16 2v4M3 10h18M5 6h14a2 2 0 012 2v12a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2z" />
        </svg>
      );
    case "chat":
      return (
        <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h8M8 14h5M21 12c0 4.418-4.03 8-9 8a9.77 9.77 0 01-4-.82L3 20l.82-4A7.73 7.73 0 013 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
        </svg>
      );
    case "bookmarks":
      return (
        <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
        </svg>
      );
    case "tasks":
      return (
        <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 11l3 3L22 4M5 5h4M5 12h4M5 19h4" />
        </svg>
      );
    case "code":
      return (
        <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 18l6-6-6-6M8 6l-6 6 6 6" />
        </svg>
      );
    case "design":
      return (
        <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3a9 9 0 109 9H12V3z" />
        </svg>
      );
    case "ai":
      return (
        <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3l1.8 5.5L19 10l-5.2 1.5L12 17l-1.8-5.5L5 10l5.2-1.5L12 3z" />
        </svg>
      );
    case "research":
      return (
        <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 14a4 4 0 118 0 4 4 0 01-8 0zM2 20l4-4M14 3a7 7 0 017 7" />
        </svg>
      );
    case "study":
      return (
        <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3l9 5-9 5-9-5 9-5zm-7 7v6l7 4 7-4v-6" />
        </svg>
      );
    case "personal":
      return (
        <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 20v-6m0 0a4 4 0 100-8 4 4 0 000 8zm8-2a8 8 0 10-16 0" />
        </svg>
      );
    default:
      return null;
  }
}

function StatCard({
  label,
  value,
  tone,
  spark,
}: {
  label: string;
  value: string;
  tone: "violet" | "green" | "blue" | "yellow";
  spark: string;
}) {
  const toneClasses = {
    violet: "text-violet-300",
    green: "text-emerald-300",
    blue: "text-sky-300",
    yellow: "text-amber-300",
  };

  return (
    <div className="rounded-[24px] border border-white/8 bg-white/[0.03] p-4 shadow-lg shadow-black/10">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm text-zinc-400">{label}</p>
          <p className={`mt-2 text-3xl font-semibold ${toneClasses[tone]}`}>{value}</p>
        </div>
        <div className="h-10 w-10 rounded-2xl border border-white/8 bg-black/20" />
      </div>
      <svg className="mt-4 h-10 w-full" viewBox="0 0 160 40" fill="none" aria-hidden="true">
        <path d={spark} stroke="currentColor" className={toneClasses[tone]} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  );
}

function ActivityAvatar({ name }: { name: string }) {
  const logo = logoUrlFor(name);

  return (
    <div className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-white/[0.04] ring-1 ring-white/10">
      {logo ? (
        <div
          role="img"
          aria-label={name}
          className="h-7 w-7 rounded-lg bg-center bg-cover"
          style={{ backgroundImage: `url(${logo})` }}
        />
      ) : (
        <span className="text-xs font-semibold text-white">{name.slice(0, 2).toUpperCase()}</span>
      )}
    </div>
  );
}

export default function Dashboard() {
  const [activities, setActivities] = useState<Activity[]>([]);
  const [bookmarksCount, setBookmarksCount] = useState(0);
  const [projectsCount, setProjectsCount] = useState(0);
  const [selectedDate, setSelectedDate] = useState<string>(new Date().toISOString().split("T")[0]);
  const [summary, setSummary] = useState<SummaryData>({});

  useEffect(() => {
    const fetchDashboard = async () => {
      const today = selectedDate || new Date().toISOString().split("T")[0];

      const [activitiesResult, bookmarksResult, projectsResult, summaryResponse] = await Promise.all([
        supabase
          .from("activities")
          .select("*")
          .gte("created_at", `${today}T00:00:00`)
          .lte("created_at", `${today}T23:59:59`)
          .order("created_at", { ascending: false }),
        supabase.from("bookmarks").select("id"),
        supabase.from("projects").select("id, title"),
        fetch(`/api/summary?date=${encodeURIComponent(today)}`),
      ]);

      setActivities((activitiesResult.data as Activity[]) || []);
      setBookmarksCount(bookmarksResult.data?.length || 0);
      setProjectsCount(projectsResult.data?.length || 0);

      const summaryData = (await summaryResponse.json()) as SummaryData;
      setSummary(summaryData);
    };

    void fetchDashboard();
  }, [selectedDate]);

  const totalSeconds = activities.reduce((sum, activity) => sum + (activity.duration || 0), 0);
  const uniqueApps = new Set(activities.map((activity) => activity.source_name)).size;
  const tasksCompleted = activities.length;
  const focusBreaks = activities.filter((activity) => activity.focus_break).length;
  const topProject = summary.topProject || "No project";
  const selectedLabel = formatLongDate(selectedDate);
  const greeting = useMemo(() => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good morning";
    if (hour < 18) return "Good afternoon";
    return "Good evening";
  }, []);

  const dayPreview = activities.slice(0, 3);

  return (
    <main className="relative flex min-h-screen overflow-hidden bg-[#070707] text-white pb-40">
      <aside className="hidden w-[300px] shrink-0 border-r border-white/8 bg-black/30 px-5 py-6 backdrop-blur xl:flex xl:flex-col">
        <div className="rounded-[28px] border border-white/8 bg-white/[0.03] p-4">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-500/10 ring-1 ring-white/10">
              <DashboardIcon kind="home" className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-semibold">Chrona</h1>
              <p className="text-sm text-zinc-500">Your AI Productivity Journal</p>
            </div>
          </div>
        </div>

        <nav className="mt-6 space-y-2">
          {navItems.map((item) => {
            const active = item.label === "Dashboard";

            return (
              <Link
                key={item.label}
                href={item.href}
                className={`flex items-center gap-3 rounded-2xl px-4 py-3 text-sm transition-colors ${
                  active
                    ? "bg-white/8 text-white shadow-inner shadow-black/10"
                    : "text-zinc-400 hover:bg-white/[0.03] hover:text-white"
                }`}
              >
                <DashboardIcon kind={item.icon} />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="mt-8">
          <p className="px-3 text-xs uppercase tracking-[0.28em] text-zinc-500">Categories</p>
          <div className="mt-3 space-y-2">
            {categories.map((category) => (
              <div
                key={category.label}
                className="flex items-center gap-3 rounded-2xl px-4 py-3 text-sm text-zinc-400 transition-colors hover:bg-white/[0.03] hover:text-white"
              >
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/[0.04] ring-1 ring-white/8">
                  <DashboardIcon kind={category.icon} className="h-4 w-4" />
                </div>
                <span>{category.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-auto pt-6">
          <Link
            href="/dashboard"
            className="flex items-center gap-3 rounded-2xl border border-white/8 bg-white/[0.03] px-4 py-3 text-sm text-zinc-300 transition-colors hover:bg-white/[0.05] hover:text-white"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/[0.04]">
              <DashboardIcon kind="personal" className="h-4 w-4" />
            </div>
            <span>Settings</span>
          </Link>
        </div>
      </aside>

      <section className="flex min-w-0 flex-1 flex-col gap-6 px-5 py-5 xl:px-8">
        <div className="grid min-w-0 gap-6 2xl:grid-cols-[minmax(0,1fr)_380px]">
          <div className="min-w-0 space-y-6">
            <div className="rounded-[34px] border border-white/8 bg-white/[0.02] p-5 shadow-2xl shadow-black/25 backdrop-blur">
              <div className="mb-4 flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm text-zinc-500">{greeting}</p>
                  <h2 className="mt-1 text-4xl font-semibold tracking-tight">Here&apos;s your day at a glance.</h2>
                  <div className="mt-4 flex flex-wrap items-center gap-3 text-sm text-zinc-500">
                    <span className="rounded-full border border-white/8 bg-white/[0.03] px-3 py-1">Projects {projectsCount}</span>
                    <span className="rounded-full border border-white/8 bg-white/[0.03] px-3 py-1">Focus breaks {focusBreaks}</span>
                    <span className="rounded-full border border-white/8 bg-white/[0.03] px-3 py-1">AI score {summary.productivityScore || 0}/100</span>
                  </div>
                </div>
                <div className="rounded-2xl border border-white/8 bg-black/25 px-4 py-3 text-right">
                  <p className="text-xs uppercase tracking-[0.24em] text-zinc-500">{selectedLabel}</p>
                  <p className="mt-1 text-sm text-zinc-300">{topProject}</p>
                </div>
              </div>
            </div>

            <div className="mx-auto w-full max-w-5xl">
              <MemorySearch />
            </div>

            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              <StatCard
                label="Total Focus Time"
                value={formatTime(totalSeconds)}
                tone="violet"
                spark="M0 30 C 16 30, 20 20, 35 24 S 60 33, 76 28 S 100 10, 120 14 S 140 35, 160 8"
              />
              <StatCard
                label="Tasks Completed"
                value={String(tasksCompleted)}
                tone="green"
                spark="M0 28 C 15 30, 22 12, 35 18 S 58 35, 76 20 S 100 6, 118 10 S 142 28, 160 7"
              />
              <StatCard
                label="Apps Used"
                value={String(uniqueApps)}
                tone="blue"
                spark="M0 26 C 14 18, 25 32, 40 24 S 66 10, 80 17 S 108 31, 124 20 S 146 8, 160 12"
              />
              <StatCard
                label="Bookmarks Saved"
                value={String(bookmarksCount)}
                tone="yellow"
                spark="M0 30 C 14 29, 24 18, 42 22 S 66 34, 84 20 S 110 12, 128 16 S 146 27, 160 11"
              />
            </div>

            <div className="rounded-[34px] border border-white/8 bg-white/[0.02] p-5 shadow-2xl shadow-black/25 backdrop-blur">
              <div className="mb-4 flex items-center justify-between gap-4">
                <div>
                  <h3 className="text-lg font-semibold">Memory Timeline</h3>
                  <p className="text-sm text-zinc-500">Your AI-powered memory feed</p>
                </div>
                <button className="rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2 text-sm text-zinc-300 transition-colors hover:bg-white/[0.06] hover:text-white">
                  View Full Timeline
                </button>
              </div>

              <Timeline />
            </div>
          </div>

          <aside className="min-w-0 space-y-6">
            <div className="rounded-[34px] border border-white/8 bg-white/[0.02] p-5 shadow-2xl shadow-black/25 backdrop-blur">
              <Calendar onDateSelect={setSelectedDate} />
            </div>

            <div className="rounded-[34px] border border-white/8 bg-white/[0.02] p-5 shadow-2xl shadow-black/25 backdrop-blur">
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-semibold">{formatLongDate(selectedDate)}</h3>
                  <p className="text-sm text-zinc-500">{dayPreview.length} tracked items</p>
                </div>
              </div>

              <div className="space-y-3">
                {dayPreview.length > 0 ? (
                  dayPreview.map((activity) => (
                    <div
                      key={activity.id}
                      className="flex items-center gap-3 rounded-2xl border border-white/8 bg-white/[0.03] px-3 py-3"
                    >
                      <ActivityAvatar name={activity.source_name} />
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-medium">{activity.window_title || activity.source_name}</p>
                        <p className="truncate text-xs text-zinc-500">
                          {activity.source_name} - {formatTime(activity.duration || 0)}
                        </p>
                      </div>
                      <span className="text-xs text-zinc-500">{formatClock(activity.created_at)}</span>
                    </div>
                  ))
                ) : (
                  <div className="rounded-2xl border border-dashed border-white/8 bg-white/[0.02] px-6 py-8 text-center text-sm text-zinc-500">
                    No sessions for this day.
                  </div>
                )}
              </div>

              <button className="mt-4 w-full rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-zinc-200 transition-colors hover:bg-white/[0.06] hover:text-white">
                View Day Summary
              </button>
            </div>

            <DailySummary date={selectedDate} />

            <div className="rounded-[34px] border border-white/8 bg-white/[0.02] p-5 shadow-2xl shadow-black/25 backdrop-blur">
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-semibold">Chrona AI</h3>
                  <p className="text-sm text-zinc-500">Ask about your work, focus, or memory</p>
                </div>
              </div>
              <div className="h-[420px]">
                <ChronaChat />
              </div>
            </div>

            <WeeklySummary />
            <FocusMode />
          </aside>
        </div>
      </section>

      <AppDock />
    </main>
  );
}
