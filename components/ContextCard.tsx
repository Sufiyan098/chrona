"use client";

import { useEffect, useState } from "react";

interface Memory {
  id: string;
  title: string;
  description?: string;
  content?: string;
  created_at: string;
}

export default function ContextCard() {
  const [context, setContext] = useState<{ latest: Memory | null; recent: Memory[] } | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Temporary: hardcoded user ID until auth is connected
    const YOUR_USER_ID = "207f21df-ae54-4437-bb88-9b0ad01090d7";

    fetch(`/api/context?userId=${YOUR_USER_ID}`)
      .then((res) => res.json())
      .then((data) => {
        setContext(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="rounded-2xl border border-zinc-800 bg-zinc-900 p-5">
        <p className="text-sm text-zinc-500">Loading context...</p>
      </div>
    );
  }

  if (!context?.latest) {
    return (
      <div className="rounded-2xl border border-zinc-800 bg-zinc-900 p-5">
        <p className="text-sm text-zinc-500">No recent context</p>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-zinc-800 bg-zinc-900 p-5">
      <p className="text-sm text-zinc-500">
        Continue where you left off
      </p>
      <h2 className="mt-2 text-xl font-bold">
        {context.latest.title}
      </h2>
      <p className="mt-2 text-zinc-400">
        {context.latest.description}
      </p>
      <button
        className="mt-4 rounded-lg bg-white px-4 py-2 text-black"
      >
        Resume
      </button>

      <div className="mt-6">
        <h3 className="mb-3 font-semibold">
          Recent Memories
        </h3>
        {context.recent.slice(0, 5).map((memory: Memory) => (
          <div
            key={memory.id}
            className="mb-2 rounded-lg bg-zinc-800 p-2"
          >
            {memory.title}
          </div>
        ))}
      </div>
    </div>
  );
}