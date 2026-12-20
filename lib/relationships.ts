import { createClient } from "@/lib/supabase/server";

export async function linkMemories(
  memoryA: string,
  memoryB: string,
  type: string
) {
  const supabase = await createClient();

  return await supabase
    .from("memory_links")
    .insert({
      memory_id: memoryA,
      related_memory_id: memoryB,
      relationship_type: type,
    });
}