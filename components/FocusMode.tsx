"use client";

import { useEffect, useState } from "react";

type FocusData = {
  distractionCount: number;
  distractionTime: number;
};

export default function FocusMode() {
  const [data, setData] = useState<FocusData | null>(null);

  useEffect(() => {
    fetch("/api/focus")
      .then((response) => response.json())
      .then((payload: FocusData) => setData(payload));
  }, []);

  return (
    <div className="rounded-2xl border border-zinc-800 bg-zinc-900 p-4">
      <h2 className="text-lg font-bold">Focus Report</h2>

      <p>Distractions: {data?.distractionCount || 0}</p>
      <p>Lost Time: {data?.distractionTime || 0}s</p>
    </div>
  );
}
