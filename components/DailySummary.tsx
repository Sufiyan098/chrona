"use client";

import { useEffect, useState } from "react";

type DailySummaryProps = {
  date?: string;
};

type SummaryResponse = {
  summary?: string;
};

export default function DailySummary({ date }: DailySummaryProps) {
  const [summary, setSummary] = useState("Loading summary...");

  useEffect(() => {
    const summaryUrl = date ? `/api/summary?date=${encodeURIComponent(date)}` : "/api/summary";

    fetch(summaryUrl)
      .then((response) => response.json())
      .then((data: SummaryResponse) => {
        setSummary(data.summary || "No activity today.");
      })
      .catch(() => setSummary("No activity today."));
  }, [date]);

  return (
    <div className="rounded-[28px] border border-zinc-800 bg-zinc-950/90 p-4 shadow-xl shadow-black/20">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-white">AI Summary</h2>
          <p className="text-sm text-zinc-500">What Chrona noticed today</p>
        </div>
        <span className="rounded-full bg-blue-500/15 px-2.5 py-1 text-xs text-blue-300">Daily</span>
      </div>

      <p className="whitespace-pre-line text-sm leading-6 text-zinc-300">{summary}</p>
    </div>
  );
}
