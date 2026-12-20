"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function CreateProject() {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [isCreating, setIsCreating] = useState(false);
  const [success, setSuccess] = useState(false);

  const createProject = async () => {
    if (!title.trim()) return;
    
    setIsCreating(true);
    
    const response = await fetch("/api/projects", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title,
        description,
        category,
      }),
    });
    
    const result = await response.json();
    
    if (!response.ok) {
      alert(result.error || "Failed to create project");
      setIsCreating(false);
      return;
    }
    
    // Show success feedback
    setSuccess(true);
    setTitle("");
    setDescription("");
    setCategory("");
    setIsCreating(false);
    
    // Refresh after short delay
    setTimeout(() => {
      router.refresh();
    }, 1500);
  };

  return (
    <div className="p-6 rounded-2xl bg-zinc-900 border border-zinc-800">
      <h2 className="text-lg font-semibold mb-4">Create New Project</h2>
      
      {success ? (
        <div className="p-4 rounded-xl bg-green-500/20 border border-green-500/50 text-center">
          <p className="text-green-400 font-medium">✓ Project created successfully!</p>
          <p className="text-sm text-green-400/70 mt-1">Refreshing...</p>
        </div>
      ) : (
        <div className="space-y-3">
          <input
            placeholder="Project Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full p-3 bg-zinc-950 border border-zinc-800 rounded-xl text-white placeholder-zinc-500 focus:outline-none focus:border-blue-500"
          />
          <input
            placeholder="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full p-3 bg-zinc-950 border border-zinc-800 rounded-xl text-white placeholder-zinc-500 focus:outline-none focus:border-blue-500"
          />
          <input
            placeholder="Category (e.g., Learning, Development, Design)"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full p-3 bg-zinc-950 border border-zinc-800 rounded-xl text-white placeholder-zinc-500 focus:outline-none focus:border-blue-500"
          />
          <button
            onClick={createProject}
            disabled={!title.trim() || isCreating}
            className="w-full px-4 py-3 bg-white text-black font-semibold rounded-xl hover:bg-zinc-200 disabled:bg-zinc-700 disabled:cursor-not-allowed transition-colors"
          >
            {isCreating ? "Creating..." : "Create Project"}
          </button>
        </div>
      )}
    </div>
  );
}