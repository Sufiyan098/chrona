"use client";

import Link from "next/link";
import { useState } from "react";

import { createClient } from "@/lib/supabase/browser";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const supabase = createClient();

  const signIn = async () => {
    setLoading(true);
    setMessage("");

    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      setMessage(`Error: ${error.message}`);
      setLoading(false);
      return;
    }

    if (data.user) {
      setMessage("Login successful! Redirecting...");
      window.location.href = "/dashboard";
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
            <p className="text-xs uppercase tracking-[0.3em] text-zinc-500">Welcome back</p>
            <h1 className="mt-3 text-4xl font-semibold tracking-tight">Sign in to Chrona.</h1>
            <p className="mt-3 max-w-xl text-zinc-400">
              Continue where you left off with your memory workspace.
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
              onClick={signIn}
              disabled={loading}
              className="w-full rounded-2xl bg-white px-6 py-4 font-semibold text-black transition-colors hover:bg-zinc-200 disabled:opacity-50"
            >
              {loading ? "Signing in..." : "Sign In"}
            </button>
            {message && (
              <p className={`text-sm ${message.startsWith("Error") ? "text-red-400" : "text-green-400"}`}>
                {message}
              </p>
            )}
            <p className="text-center text-zinc-400 text-sm">
              Don't have an account?{" "}
              <Link href="/signup" className="text-blue-400 hover:underline">
                Sign up
              </Link>
            </p>
          </div>
        </div>

        <div className="hidden lg:flex items-center justify-center">
          <div className="text-center">
            <div className="w-24 h-24 mx-auto rounded-3xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
              <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}