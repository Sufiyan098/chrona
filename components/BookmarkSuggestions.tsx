"use client";

import { useEffect, useState } from "react";

interface Suggestion {
  id: string;
  source_name: string;
  source_url: string;
  duration: number;
  category: string;
}

export default function BookmarkSuggestions() {
  const [suggestions, setSuggestions] = useState<Suggestion[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/bookmark-suggestions")
      .then((res) => res.json())
      .then((data) => {
        setSuggestions(data.suggestions || []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    return mins > 60 ? `${Math.floor(mins / 60)}h ${mins % 60}m` : `${mins}m`;
  };

  if (loading) {
    return (
      <div className="rounded-3xl bg-zinc-950 border border-zinc-800 p-4">
        <h3 className="text-lg font-semibold mb-4 text-zinc-400">Suggested Bookmarks</h3>
        <div className="animate-pulse space-y-3">
          {[1, 2].map((i) => (
            <div key={i} className="h-20 bg-zinc-900 rounded-xl"></div>
          ))}
        </div>
      </div>
    );
  }

  if (suggestions.length === 0) {
    return (
      <div className="rounded-3xl bg-zinc-950 border border-zinc-800 p-4">
        <h3 className="text-lg font-semibold mb-4 text-zinc-400">Suggested Bookmarks</h3>
        <div className="text-center py-6 text-zinc-500">
          <p className="text-sm">No suggestions yet</p>
          <p className="text-xs mt-1">Spend more time on productive sites</p>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-3xl bg-zinc-950 border border-zinc-800 p-4">
      <div className="flex items-center gap-2 mb-4">
        <h3 className="text-lg font-semibold text-zinc-400">Suggested Bookmarks</h3>
        <span className="px-2 py-0.5 text-xs rounded-full bg-blue-500/20 text-blue-400">
          {suggestions.length}
        </span>
      </div>

      <div className="space-y-3">
        {suggestions.slice(0, 5).map((item) => (
          <div
            key={item.id}
            className="p-3 rounded-xl bg-zinc-900 border border-zinc-800 hover:border-blue-500/50 transition-colors cursor-pointer group"
          >
            <div className="flex items-start justify-between">
              <div className="flex-1 min-w-0">
                <p className="font-medium text-white truncate">{item.source_name}</p>
                <p className="text-xs text-zinc-500 truncate mt-1">{item.source_url}</p>
              </div>
              <div className="flex items-center gap-2 ml-2">
                <span className="text-xs text-zinc-400">{formatTime(item.duration)}</span>
                <button
                  onClick={async () => {
                    await fetch("/api/save-bookmark", {
                      method: "POST",
                      headers: { "Content-Type": "application/json" },
                      body: JSON.stringify(item),
                    });
                    // Optionally remove from list or show success
                  }}
                  className="opacity-0 group-hover:opacity-100 p-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 transition-all"
                >
                  <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
                  </svg>
                </button>
              </div>
            </div>
            <div className="mt-2">
              <span className="inline-block px-2 py-0.5 text-xs rounded-md bg-zinc-800 text-zinc-400">
                {item.category}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}