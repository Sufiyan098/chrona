import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white">
      {/* Hero */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-purple-500/5 to-transparent"></div>
        <div className="absolute top-20 left-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl"></div>
        
        <div className="relative max-w-6xl mx-auto px-6 py-24">
          <div className="text-center mb-16">
            <h1 className="text-6xl font-bold mb-6">
              Your <span className="text-blue-400">Intelligent</span> Memory OS
            </h1>
            <p className="text-xl text-zinc-400 max-w-2xl mx-auto">
              Track time, save bookmarks, organize projects. Chrona becomes your second brain.
            </p>
            <div className="flex gap-4 justify-center mt-8">
              <Link href="/login" className="px-8 py-3 rounded-xl bg-white text-black font-semibold hover:bg-zinc-200 transition-colors">
                Sign In
              </Link>
              <Link href="/signup" className="px-8 py-3 rounded-xl bg-zinc-800 text-white font-semibold hover:bg-zinc-700 transition-colors">
                Get Started
              </Link>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="grid md:grid-cols-3 gap-6 mb-16">
            <Link href="/dashboard" className="group p-8 rounded-3xl bg-zinc-900 border border-zinc-800 hover:border-blue-500/50 transition-all">
              <div className="w-12 h-12 rounded-2xl bg-blue-500/20 flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-2">Dashboard</h3>
              <p className="text-zinc-400">View your daily activity, weekly summary, and productivity score.</p>
            </Link>

            <Link href="/bookmarks" className="group p-8 rounded-3xl bg-zinc-900 border border-zinc-800 hover:border-purple-500/50 transition-all">
              <div className="w-12 h-12 rounded-2xl bg-purple-500/20 flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-2">Bookmarks</h3>
              <p className="text-zinc-400">Your permanent library of saved links and resources.</p>
            </Link>

            <Link href="/projects" className="group p-8 rounded-3xl bg-zinc-900 border border-zinc-800 hover:border-green-500/50 transition-all">
              <div className="w-12 h-12 rounded-2xl bg-green-500/20 flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-2">Projects</h3>
              <p className="text-zinc-400">Organize your work into structured projects with linked memory.</p>
            </Link>
          </div>

          {/* Features */}
          <div className="text-center">
            <h2 className="text-2xl font-bold mb-8">What Chrona Does</h2>
            <div className="grid md:grid-cols-4 gap-4">
              {[
                { name: "Track Time", desc: "Auto-categorize your activity" },
                { name: "Smart Suggestions", desc: "AI recommends what to save" },
                { name: "Productivity Score", desc: "Gamified performance metric" },
                { name: "Project Memory", desc: "Organized by project" },
              ].map((feature) => (
                <div key={feature.name} className="p-4 rounded-xl bg-zinc-900/50 border border-zinc-800">
                  <h3 className="font-semibold text-blue-400">{feature.name}</h3>
                  <p className="text-sm text-zinc-500 mt-1">{feature.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
