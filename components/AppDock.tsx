"use client";

import { useEffect, useState } from "react";

type DockApp = {
  id: string;
  name: string;
  url: string;
  native_url?: string | null;
  icon?: string | null;
  image_url?: string | null;
};

const defaultApps: DockApp[] = [
  { id: "default-chatgpt", name: "ChatGPT", url: "https://chat.openai.com", icon: "GPT" },
  { id: "default-copilot", name: "Copilot", url: "https://copilot.microsoft.com", icon: "CPL" },
  { id: "default-claude", name: "Claude", url: "https://claude.ai", icon: "CLD" },
  { id: "default-github", name: "GitHub", url: "https://github.com", icon: "GH" },
  { id: "default-spotify", name: "Spotify", url: "https://open.spotify.com", icon: "SP" },
  { id: "default-ollama", name: "Ollama", url: "https://ollama.com", icon: "OL" },
];

function DockIcon({ name, fallback }: { name: string; fallback: string }) {
  const normalized = name.toLowerCase();

  if (normalized.includes("chatgpt") || normalized.includes("gpt")) {
    return (
      <svg className="h-7 w-7 text-emerald-300" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M12 3l6.5 3.75v7.5L12 18l-6.5-3.75v-7.5L12 3Z" stroke="currentColor" strokeWidth="1.6" />
        <path d="M12 7v10" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        <path d="M8.5 9.25 12 11.25l3.5-2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    );
  }

  if (normalized.includes("copilot")) {
    return (
      <svg className="h-7 w-7 text-sky-300" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="7.5" stroke="currentColor" strokeWidth="1.6" />
        <path d="M7.5 14.5c1.2-2.5 3-3.8 4.5-3.8s3.3 1.3 4.5 3.8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        <path d="M10.2 8.2l1.1-2.2 1.1 2.2 2.2 1.1-2.2 1.1-1.1 2.2-1.1-2.2-2.2-1.1 2.2-1.1Z" fill="currentColor" />
      </svg>
    );
  }

  if (normalized.includes("claude")) {
    return (
      <svg className="h-7 w-7 text-orange-300" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M12 4.5 14.5 9l4.5 2.5-4.5 2.5L12 18.5 9.5 14l-4.5-2.5L9.5 9 12 4.5Z" fill="currentColor" />
      </svg>
    );
  }

  if (normalized.includes("github")) {
    return (
      <svg className="h-7 w-7 text-white" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.6" />
        <path d="M8.5 15.5c1.2 1 2.6 1.5 3.5 1.5s2.3-.5 3.5-1.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        <path d="M9 9.5c.5-.7 1.3-1.2 3-1.2s2.5.5 3 1.2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    );
  }

  if (normalized.includes("spotify")) {
    return (
      <svg className="h-7 w-7 text-green-300" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.6" />
        <path d="M7.5 10.2c3-1 6.5-.8 9.2.7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        <path d="M8.5 13c2.3-.6 4.9-.4 7.1.6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        <path d="M9.2 15.4c1.6-.3 3.3-.1 4.9.4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    );
  }

  if (normalized.includes("ollama")) {
    return (
      <svg className="h-7 w-7 text-fuchsia-300" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="1.6" />
        <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.6" />
      </svg>
    );
  }

  return <span>{fallback}</span>;
}

function getLogoSrc(app: DockApp) {
  if (app.image_url?.trim()) {
    return app.image_url.trim();
  }

  try {
    const url = new URL(app.url);
    return `https://www.google.com/s2/favicons?sz=128&domain=${url.hostname}`;
  } catch {
    return null;
  }
}

export default function AppDock() {
  const [apps, setApps] = useState<DockApp[]>(defaultApps);

  useEffect(() => {
    fetch("/api/dock")
      .then((response) => response.json())
      .then((data: DockApp[] | null) => {
        if (data && data.length > 0) {
          setApps(data);
        }
      })
      .catch(() => setApps(defaultApps));
  }, []);

  return (
    <div className="fixed bottom-6 left-1/2 z-40 flex max-w-[92vw] -translate-x-1/2 gap-3 overflow-x-auto rounded-3xl border border-zinc-800 bg-zinc-900/95 px-4 py-3 shadow-2xl shadow-black/40 backdrop-blur sm:gap-4 sm:px-6 sm:py-4">
      {apps.map((app) => {
        const launchUrl = app.native_url?.trim() || app.url;
        const isNative = Boolean(app.native_url?.trim()) && !launchUrl.startsWith("http");
        const logoSrc = getLogoSrc(app);

        return (
          <a
            key={app.id}
            href={launchUrl}
            target={isNative ? "_self" : "_blank"}
            rel={isNative ? undefined : "noreferrer"}
            className="group flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-zinc-700 bg-zinc-800 text-xs font-semibold tracking-wide text-white transition-transform hover:scale-110 hover:border-zinc-500 hover:bg-zinc-700"
            aria-label={app.name}
            title={`${app.name}${isNative ? " (native)" : ""}`}
          >
            {logoSrc ? (
              <div
                role="img"
                aria-label={app.name}
                className="h-full w-full bg-center bg-cover"
                style={{ backgroundImage: `url(${logoSrc})` }}
              />
            ) : (
              <DockIcon name={app.name} fallback={app.icon || app.name.slice(0, 2).toUpperCase()} />
            )}
          </a>
        );
      })}
    </div>
  );
}
