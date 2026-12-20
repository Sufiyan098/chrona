import { createClient } from "@/lib/supabase/server";
import { SupabaseClient } from "@supabase/supabase-js";
import { generateEmbedding } from "@/lib/ai/embeddings";

export async function createMemory({
  supabase: providedClient,
  user_id,
  project_id,
  memory_type,
  title,
  description,
  source_name,
  source_url,
  metadata = {},
  importance = 50,
}: {
  supabase?: SupabaseClient;
  user_id: string;
  project_id?: string | null;
  memory_type: string;
  title: string;
  description?: string;
  source_name?: string;
  source_url?: string;
  metadata?: any;
  importance?: number;
}) {
  const supabase = providedClient || await createClient();

  const embeddingText = `
Title: ${title}
Description: ${description ?? ""}
Source: ${source_name ?? ""}
URL: ${source_url ?? ""}
Type: ${memory_type}
`;

  const embedding = await generateEmbedding(embeddingText);

  const result = await supabase
    .from("memories")
    .insert({
      user_id,
      project_id,
      memory_type,
      title,
      description,
      source_name,
      source_url,
      metadata,
      importance,
      embedding,
    });

  console.log("Memory Result:", result);

  return result;
}

// Semantic search using vector similarity
export async function searchMemories(
  query: string,
  options: {
    supabase?: SupabaseClient;
    user_id: string;
    project_id?: string;
    limit?: number;
    threshold?: number;
  }
) {
  const { supabase: providedClient, user_id, project_id, limit = 5, threshold } = options;
  const supabase = providedClient || await createClient();

  // Generate embedding for the query
  const queryEmbedding = await generateEmbedding(query);

  // Build the query
  let dbQuery = supabase
    .from("memories")
    .select("*")
    .eq("user_id", user_id);

  if (project_id) {
    dbQuery = dbQuery.eq("project_id", project_id);
  }

  // Get all memories (we'll filter by similarity in code)
  const { data: memories, error } = await dbQuery;

  if (error) {
    console.error("Search error:", error);
    throw error;
  }

  if (!memories || memories.length === 0) {
    return [];
  }

  // Calculate cosine similarity for each memory
  const results = memories
    .filter((m) => m.embedding)
    .map((memory) => ({
      ...memory,
      similarity: cosineSimilarity(queryEmbedding, memory.embedding),
    }))
    .filter((m) => !threshold || m.similarity >= threshold)
    .sort((a, b) => b.similarity - a.similarity)
    .slice(0, limit);

  return results;
}

// Cosine similarity between two vectors
function cosineSimilarity(a: number[], b: number[]): number {
  if (!a || !b || a.length !== b.length) {
    return 0;
  }

  let dotProduct = 0;
  let normA = 0;
  let normB = 0;

  for (let i = 0; i < a.length; i++) {
    dotProduct += a[i] * b[i];
    normA += a[i] * a[i];
    normB += b[i] * b[i];
  }

  return dotProduct / (Math.sqrt(normA) * Math.sqrt(normB));
}