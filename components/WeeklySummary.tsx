"use client";

import { useEffect, useState } from "react";

interface CategoryData {
  category: string;
  time: number;
  percentage: number;
  color: string;
}

const categoryColors: Record<string, string> = {
  "Development": "from-blue-500 to-cyan-400",
  "Social Media": "from-pink-500 to-rose-400",
  "Entertainment": "from-purple-500 to-violet-400",
  "Productivity": "from-green-500 to-emerald-400",
  "Communication": "from-orange-500 to-amber-400",
  "Research": "from-indigo-500 to-blue-400",
  "default": "from-zinc-500 to-zinc-400",
};

export default function WeeklySummary() {
  const [summary, setSummary] = useState<CategoryData[]>([]);
  const [score, setScore] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/summary")
      .then((res) => res.json())
      .then((data) => {
        const summaryData = data.breakdown || (typeof data.summary === "object" ? data.summary : null);
        if (!summaryData) {
          setSummary([]);
          setLoading(false);
          return;
        }

        setScore(data.productivityScore || 0);

        const totalTime = Object.values(summaryData).reduce((sum: number, t) => sum + Number(t), 0);
        
        const formatted = Object.entries(summaryData)
          .map(([category, time]) => ({
            category,
            time: Number(time),
            percentage: totalTime > 0 ? (Number(time) / totalTime) * 100 : 0,
            color: categoryColors[category] || categoryColors["default"],
          }))
          .sort((a, b) => b.time - a.time);

        setSummary(formatted);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    if (hours > 0) return `${hours}h ${mins}m`;
    return `${mins}m`;
  };

  const getTotalTime = () => {
    const total = summary.reduce((sum, item) => sum + item.time, 0);
    return formatTime(total);
  };

  if (loading) {
    return (
      <div className="rounded-3xl bg-zinc-950 border border-zinc-800 p-4">
        <h3 className="text-lg font-semibold mb-4 text-zinc-400">Weekly Summary</h3>
        <div className="animate-pulse space-y-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-16 bg-zinc-900 rounded-xl"></div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-3xl bg-zinc-950 border border-zinc-800 p-4">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-zinc-400">Weekly Summary</h3>
        <span className="text-sm font-medium text-blue-400">{getTotalTime()}</span>
      </div>

      {/* Productivity Score */}
      <div className="p-4 rounded-2xl bg-zinc-900 border border-zinc-800 mb-4">
        <h2 className="text-sm font-medium text-zinc-400">Productivity Score</h2>
        <p className="text-4xl mt-2 font-bold">
          <span className={score >= 70 ? "text-green-400" : score >= 40 ? "text-yellow-400" : "text-red-400"}>
            {score}
          </span>
          <span className="text-lg text-zinc-600">/100</span>
        </p>
      </div>

      {summary.length === 0 ? (
        <div className="text-center py-8 text-zinc-500">
          <p className="text-sm">No activity data yet</p>
          <p className="text-xs mt-1">Start using apps to see your summary</p>
        </div>
      ) : (
        <div className="space-y-3">
          {summary.map((item) => (
            <div key={item.category} className="space-y-1">
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium text-zinc-300">{item.category}</span>
                <span className="text-xs text-zinc-500">{formatTime(item.time)}</span>
              </div>
              <div className="h-2 bg-zinc-900 rounded-full overflow-hidden">
                <div
                  className={`h-full bg-gradient-to-r ${item.color} rounded-full transition-all duration-500`}
                  style={{ width: `${item.percentage}%` }}
                ></div>
              </div>
              <span className="text-xs text-zinc-600">{item.percentage.toFixed(1)}%</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
