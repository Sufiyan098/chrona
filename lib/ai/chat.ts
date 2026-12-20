// Chat/conversation AI functionality
// Handles conversational AI interactions with semantic memory search

import { generateText, generateStream } from "./ollama";
import { searchMemories, type MemorySearchResult } from "./search";
import { createMemory } from "@/lib/memory";

export interface ChatOptions {
  model?: string;
  project_id?: string;
  maxMemories?: number;
}

// Default system prompt for Chrona AI
const CHRONA_SYSTEM_PROMPT = `You are Chrona, a personal AI assistant that helps users track their learning, projects, and daily activities. You have access to the user's memories and context. Be helpful, concise, and friendly.`;

// Generate a chat response with memory context
// Takes user_id and question - handles memory search internally
export async function chat(
  userId: string,
  userMessage: string,
  options: ChatOptions = {}
): Promise<string> {
  const { model = "gemma3:27b-cloud", project_id, maxMemories = 5 } = options;

  // Search relevant memories from database (uses stored embeddings)
  const relevantMemories = await searchMemories(userMessage, {
    user_id: userId,
    project_id,
    limit: maxMemories,
  });

  // Build context from memories
  const memoryContext = relevantMemories
    .map((r) => `- ${r.title}: ${r.description || ""}`)
    .join("\n\n");

  const systemPrompt = `${CHRONA_SYSTEM_PROMPT}

Relevant memories from your past:
${memoryContext}

When responding, consider the user's past activities and learning. Be specific about which memories you're referencing.`;

  // Generate AI response
  const reply = await generateText(userMessage, model, systemPrompt);

  // Only remember meaningful conversations
  const shouldRemember =
    userMessage.trim().length > 20 &&
    !["hi", "hello", "thanks", "thank you", "ok", "okay"].includes(
      userMessage.toLowerCase().trim()
    );

  if (shouldRemember) {
    try {
      await createMemory({
        user_id: userId,
        project_id,
        memory_type: "conversation",
        title: userMessage.slice(0, 100),
        description: reply,
        importance: 60,
      });
    } catch (err) {
      console.error("Failed to save conversation memory:", err);
    }
  }

  return reply;
}

// Stream a chat response (for real-time UI)
export async function* chatStream(
  userId: string,
  userMessage: string,
  options: ChatOptions = {}
): AsyncGenerator<string> {
  const { model = "gemma3:27b-cloud", project_id, maxMemories = 5 } = options;

  // Search relevant memories from database
  const relevantMemories = await searchMemories(userMessage, {
    user_id: userId,
    project_id,
    limit: maxMemories,
  });

  // Build context from memories
  const memoryContext = relevantMemories
    .map((r) => `- ${r.title}: ${r.description || ""}`)
    .join("\n\n");

  const systemPrompt = `${CHRONA_SYSTEM_PROMPT}

Relevant memories from your past:
${memoryContext}`;

  yield* generateStream(userMessage, model, systemPrompt);
}