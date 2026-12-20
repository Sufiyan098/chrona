"use client";

import Link from "next/link";
import { useState } from "react";

import { createClient } from "@/lib/supabase/browser";

export default function Signup() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const supabase = createClient();

  const signUp = async () => {
    setLoading(true);
    setMessage("");

    const { data, error } = await supabase.auth.signUp({
      email,
      password,
    });

    if (error) {
      setMessage(`Error: ${error.message}`);
      setLoading(false);
      return;
    }

    if (data.user) {
      setMessage("Signup successful! Please check your email to confirm.");
    }

    setLoading(false);
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#09090b] px-6 py-10 text-white">
      <div className="grid w-full max-w-5xl gap-8 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="rounded-[32px] border border-white/8 bg-white/[0.03] p-8 shadow-2xl shadow-black/20 backdrop-blur">
          <Link href="/" className="text-sm text-zinc-400 transition-colors hover:text-white">
            {"<-"} Back to Home
          </Link>

          <div className="mt-8">
            <p className="text-xs uppercase tracking-[0.3em] text-zinc-500">Get started</p>
            <h1 className="mt-3 text-4xl font-semibold tracking-tight">Create your Chrona account.</h1>
            <p className="mt-3 max-w-xl text-zinc-400">
              Save bookmarks, track projects, and resume your context from the same workspace.
            </p>
          </div>

          <div className="mt-8 space-y-4">
            <input
              className="w-full rounded-2xl border border-zinc-800 bg-zinc-950/90 p-4 text-white placeholder-zinc-500 outline-none focus:border-blue-500/60"
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <input
              className="w-full rounded-2xl border border-zinc-800 bg-zinc-950/90 p-4 text-white placeholder-zinc-500 outline-none focus:border-blue-500/60"
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <button
              onClick={signUp}
              disabled={loading}
              className="w-full rounded-2xl bg-white px-6 py-4 font-semibold text-black transition-colors hover:bg-zinc-200 disabled:opacity-50"
            >
              {loading ? "Signing up..." : "Sign Up"}
            </button>
            {message && (
              <p className={`text-sm ${message.startsWith("Error") ? "text-red-400" : "text-green-400"}`}>
                {message}
              </p>
            )}
          </div>
        </div>

        <div className="rounded-[32px] border border-zinc-800 bg-zinc-950/90 p-8 shadow-xl shadow-black/20">
          <p className="text-xs uppercase tracking-[0.3em] text-zinc-500">Why Chrona</p>
          <div className="mt-6 space-y-4">
            {[
              "Track every work session and focus break.",
              "Resume projects with tabs, bookmarks, and memory.",
              "Launch your AI tools from the dock.",
            ].map((item) => (
              <div key={item} className="rounded-2xl border border-zinc-800 bg-white/[0.03] p-4 text-sm text-zinc-300">
                {item}
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
