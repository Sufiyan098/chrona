// Semantic search functionality
// Uses stored embeddings in PostgreSQL for vector similarity search

import { createClient } from "@/lib/supabase/server";
import { generateEmbedding } from "./embeddings";
import { SupabaseClient } from "@supabase/supabase-js";

export interface SearchOptions {
  supabase?: SupabaseClient;
  user_id: string;
  project_id?: string;
  limit?: number;
  threshold?: number;
}

export interface MemorySearchResult {
  id: string;
  title: string;
  description: string | null;
  memory_type: string;
  importance: number;
  created_at: string;
  similarity: number;
}

// Search memories using stored embeddings in PostgreSQL
// This queries the database directly - no need to regenerate embeddings
export async function searchMemories(
  query: string,
  options: SearchOptions
): Promise<MemorySearchResult[]> {
  const {
    supabase: providedClient,
    user_id,
    project_id,
    limit = 5,
    threshold,
  } = options;

  const supabase = providedClient || await createClient();

  // Generate ONE embedding for the query
  const queryEmbedding = await generateEmbedding(query);

  // Build the vector search query
  // Uses the stored embedding column directly
  let dbQuery = supabase
    .from("memories")
    .select("id, title, description, memory_type, importance, created_at, embedding")
    .eq("user_id", user_id);

  if (project_id) {
    dbQuery = dbQuery.eq("project_id", project_id);
  }

  const { data: memories, error } = await dbQuery;

  if (error) {
    console.error("Search error:", error);
    throw error;
  }

  if (!memories || memories.length === 0) {
    return [];
  }

  // Calculate cosine similarity using stored embeddings
  const results = memories
    .filter((m) => m.embedding)
    .map((memory) => ({
      ...memory,
      similarity: cosineSimilarity(queryEmbedding, memory.embedding),
    }))
    .filter((m) => !threshold || m.similarity >= threshold)
    .sort((a, b) => b.similarity - a.similarity)
    .slice(0, limit);

  // Return without the embedding column to reduce payload
  return results.map(({ embedding, ...rest }) => rest);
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