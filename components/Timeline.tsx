"use client";

import { useEffect, useState } from "react";
import { MemoryIcons } from "@/lib/memory-icons";

export default function Timeline() {
  const [memories, setMemories] = useState<any[]>([]);

  useEffect(() => {
    fetch("/api/timeline")
      .then((res) => res.json())
      .then(setMemories);
  }, []);

  return (
    <div className="space-y-3">
      {memories.map((memory) => (
        <div
          key={memory.id}
          className="rounded-xl border border-zinc-800 bg-zinc-900 p-4"
        >
          <div className="flex items-center justify-between">
            <span className="font-semibold capitalize">
              {MemoryIcons[memory.memory_type] || "📌"}{" "}
              {memory.memory_type}
            </span>
            <span className="text-xs text-zinc-500">
              {new Date(memory.created_at).toLocaleString()}
            </span>
          </div>
          <h3 className="mt-2 font-medium">
            {memory.title}
          </h3>
          {memory.description && (
            <p className="mt-1 text-sm text-zinc-400">
              {memory.description}
            </p>
          )}
        </div>
      ))}
    </div>
  );
}