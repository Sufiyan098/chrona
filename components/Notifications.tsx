"use client";

import { useEffect, useState } from "react";

export default function Notifications() {
  const [items, setItems] = useState<any[]>([]);

  useEffect(() => {
    fetch("/api/notifications")
      .then((res) => res.json())
      .then(setItems);
  }, []);

  return (
    <div className="space-y-2">
      {items.map((item) => (
        <div
          key={item.id}
          className="rounded-xl border border-zinc-800 bg-zinc-900 p-3"
        >
          <h3 className="font-semibold">{item.title}</h3>
          <p className="text-sm text-zinc-400">
            {item.message}
          </p>
        </div>
      ))}
    </div>
  );
}