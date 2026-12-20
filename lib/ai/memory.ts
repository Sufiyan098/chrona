// Memory-related AI functions
// Handles embedding storage, retrieval, and memory operations

import { generateEmbedding } from "./embeddings";

export interface Memory {
  id: string;
  content: string;
  embedding?: number[];
  createdAt: Date;
  metadata?: Record<string, unknown>;
}

export interface SearchResult {
  memory: Memory;
  similarity: number;
}

// Cosine similarity between two vectors
export function cosineSimilarity(a: number[], b: number[]): number {
  if (a.length !== b.length) {
    throw new Error("Vectors must have the same dimension");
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

// Create a memory with embedding
export async function createMemory(
  content: string,
  metadata?: Record<string, unknown>
): Promise<Memory> {
  const embedding = await generateEmbedding(content);

  return {
    id: crypto.randomUUID(),
    content,
    embedding,
    createdAt: new Date(),
    metadata,
  };
}

// Search memories by semantic similarity
export async function searchMemories(
  query: string,
  memories: Memory[],
  limit: number = 5
): Promise<SearchResult[]> {
  const queryEmbedding = await generateEmbedding(query);

  const results: SearchResult[] = memories
    .filter((m) => m.embedding)
    .map((memory) => ({
      memory,
      similarity: cosineSimilarity(queryEmbedding, memory.embedding!),
    }))
    .sort((a, b) => b.similarity - a.similarity)
    .slice(0, limit);

  return results;
}