"use server";

import { createClient } from "@/lib/supabase/server";

export async function addActivity() {
  const supabase = await createClient();

  const { error } = await supabase.from("activities").insert([
    {
      source_type: "browser",
      source_name: "YouTube",
      source_url: "https://youtube.com",
      window_title: "Learning React",
      duration: 120,
      category: "Study",
      tags: ["react", "learning"],
      started_at: new Date(),
      ended_at: new Date(),
    },
  ]);

  console.log(error);
}