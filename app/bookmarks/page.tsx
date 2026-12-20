import Link from "next/link";

import { createClient } from "@/lib/supabase/server";

export default async function BookmarksPage() {
  const supabase = await createClient();

  const { data: bookmarks } = await supabase.from("bookmarks").select("*");

  const totalBookmarks = bookmarks?.length || 0;
  const categories = new Set(bookmarks?.map((bookmark) => bookmark.category).filter(Boolean));

  return (
    <main className="min-h-screen bg-[#09090b] text-white">
      <header className="border-b border-white/8 bg-black/20 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-4">
            <Link href="/" className="text-sm text-zinc-400 transition-colors hover:text-white">
              {"<-"} Home
            </Link>
            <div>
              <p className="text-xs uppercase tracking-[0.24em] text-zinc-500">Library</p>
              <h1 className="text-2xl font-semibold">Bookmark Library</h1>
            </div>
          </div>
          <Link
            href="/dashboard"
            className="rounded-xl border border-zinc-800 bg-zinc-900 px-4 py-2 text-sm transition-colors hover:border-zinc-700"
          >
            Open Dashboard
          </Link>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-6 py-8">
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="rounded-[24px] border border-zinc-800 bg-zinc-950/90 p-4">
            <p className="text-xs uppercase tracking-[0.24em] text-zinc-500">Saved Links</p>
            <p className="mt-3 text-3xl font-semibold">{totalBookmarks}</p>
          </div>
          <div className="rounded-[24px] border border-zinc-800 bg-zinc-950/90 p-4">
            <p className="text-xs uppercase tracking-[0.24em] text-zinc-500">Categories</p>
            <p className="mt-3 text-3xl font-semibold">{categories.size}</p>
          </div>
          <div className="rounded-[24px] border border-zinc-800 bg-zinc-950/90 p-4">
            <p className="text-xs uppercase tracking-[0.24em] text-zinc-500">Status</p>
            <p className="mt-3 text-3xl font-semibold">Ready</p>
          </div>
        </div>

        <div className="mt-8 rounded-[28px] border border-zinc-800 bg-zinc-950/90 p-5 shadow-xl shadow-black/20">
          <div className="mb-4 flex items-center justify-between gap-4">
            <div>
              <h2 className="text-lg font-semibold">Saved Bookmarks</h2>
              <p className="text-sm text-zinc-500">Quick access to the links that matter most.</p>
            </div>
          </div>

          {bookmarks && bookmarks.length > 0 ? (
            <div className="space-y-3">
              {bookmarks.map((bookmark) => (
                <div
                  key={bookmark.id}
                  className="flex flex-col gap-4 rounded-2xl border border-zinc-800 bg-white/[0.03] p-4 md:flex-row md:items-center md:justify-between"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-3">
                      <h3 className="truncate text-lg font-semibold">{bookmark.title || "Untitled bookmark"}</h3>
                      {bookmark.category ? (
                        <span className="rounded-full bg-zinc-900 px-2.5 py-1 text-xs text-zinc-300">
                          {bookmark.category}
                        </span>
                      ) : null}
                    </div>
                    <p className="mt-1 truncate text-sm text-zinc-500">{bookmark.url}</p>
                    {bookmark.reason ? <p className="mt-2 text-sm text-blue-300">{bookmark.reason}</p> : null}
                  </div>
                  <div className="flex shrink-0 gap-2">
                    <a
                      href={bookmark.url}
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-xl bg-white px-4 py-2 text-sm font-medium text-black transition-colors hover:bg-zinc-200"
                    >
                      Open
                    </a>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-zinc-800 bg-zinc-950/70 px-6 py-12 text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-zinc-900">
                <svg className="h-8 w-8 text-zinc-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
                </svg>
              </div>
              <h2 className="text-xl font-semibold">No bookmarks yet</h2>
              <p className="mt-2 text-zinc-500">Saved links will appear here when you bookmark useful pages.</p>
              <Link
                href="/dashboard"
                className="mt-6 inline-flex rounded-xl bg-blue-600 px-6 py-3 font-medium text-white transition-colors hover:bg-blue-700"
              >
                Go to Dashboard
              </Link>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
