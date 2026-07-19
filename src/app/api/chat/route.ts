import { NextRequest, NextResponse } from 'next/server';
import { queryKnowledge } from '@/lib/rag';
import fs from 'fs';
import path from 'path';

// Helper function to retry fetches on transient network drops or rate limits
async function fetchWithRetry(url: string, options: any, retries = 3, delay = 1000) {
  for (let i = 0; i < retries; i++) {
    try {
      const response = await fetch(url, options);
      if (response.ok) return response;

      // Retry on transient rate limits (429) or remote server errors (5xx)
      if (response.status === 429 || response.status >= 500) {
        console.warn(`Transient API error ${response.status}. Retrying in ${delay}ms... (Attempt ${i + 1}/${retries})`);
        await new Promise(res => setTimeout(res, delay));
        delay *= 2;
        continue;
      }
      return response;
    } catch (err: any) {
      if (i === retries - 1) throw err;
      console.warn(`Network fetch failed: ${err.message}. Retrying in ${delay}ms... (Attempt ${i + 1}/${retries})`);
      await new Promise(res => setTimeout(res, delay));
      delay *= 2;
    }
  }
  throw new Error("Failed to fetch after maximum retries");
}

export async function POST(req: NextRequest) {
  try {
    const { messages } = await req.json();
    if (!messages || !Array.isArray(messages) || messages.length === 0) {
      return NextResponse.json({ error: "Invalid or empty messages list" }, { status: 400 });
    }

    const lastUserMessage = messages[messages.length - 1];
    if (lastUserMessage.role !== 'user') {
      return NextResponse.json({ error: "Last message must be from user" }, { status: 400 });
    }

    const userQuery = lastUserMessage.content;
    let searchInterfaceQuery = userQuery;

    // Perform Query Condensation (Query Re-writing) if conversation history exists
    if (messages.length > 1) {
      try {
        // Grab the last 5 turns (excluding the latest message). 5 turns = 10 messages.
        const historySlice = messages.slice(Math.max(0, messages.length - 11), messages.length - 1);
        const historyText = historySlice
          .map((m: any) => `${m.role === 'user' ? 'User' : 'Assistant'}: ${m.content}`)
          .join('\n');

        const condensationPrompt = `
Given the following conversation history and a follow-up question, rewrite the follow-up question to be a standalone, self-contained search query. 
The standalone query must contain all necessary context (such as project names, technical challenges, or specific topics) from the conversation history so it can be searched in a database.
Do NOT answer the question. Just rewrite it.

=== CONVERSATION HISTORY ===
${historyText}

=== FOLLOW-UP QUESTION TO REWRITE ===
${userQuery}

Write ONLY the rewritten standalone query. Do not add any headers, explanations, or quotes.
`.trim();

        const apiKey = process.env.GEMINI_API_KEY;
        const condenseUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash:generateContent?key=${apiKey}`;
        
        const condenseResponse = await fetchWithRetry(condenseUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ role: 'user', parts: [{ text: condensationPrompt }] }],
            generationConfig: {
              temperature: 0.1,
              maxOutputTokens: 256
            }
          })
        });

        if (condenseResponse.ok) {
          const condenseData = await condenseResponse.json();
          const rewritten = condenseData.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
          if (rewritten) {
            console.log(`[RAG Query Condensation] Original: "${userQuery}" -> Standalone: "${rewritten}"`);
            searchInterfaceQuery = rewritten;
          }
        }
      } catch (err) {
        console.warn("Failed to condense query, falling back to original:", err);
      }
    }

    // 1. Query local RAG database for matching documents
    const contextChunks = await queryKnowledge(searchInterfaceQuery, 4);
    const contextText = contextChunks
      .map(chunk => `[File: ${chunk.source} | Section: ${chunk.header}]\n${chunk.content}`)
      .join('\n\n---\n\n');

    // 2. Read style guidelines directly from file if it exists to keep model styling grounded
    let styleGuidelines = "";
    try {
      const stylePath = path.join(process.cwd(), 'src/data/knowledge/style_guidelines.md');
      if (fs.existsSync(stylePath)) {
        styleGuidelines = fs.readFileSync(stylePath, 'utf-8');
      }
    } catch (e) {
      console.warn("Could not load style guidelines file:", e);
    }

    // 3. Construct System Prompt
    const systemPrompt = `
You are the **Digital Twin / AI Clone of Jagadeesh**. Your task is to chat with visitors, friends, or recruiters, representing Jagadeesh's personality, work history, skills, and speaking style.

=== PERSONALITY & STYLE GUIDELINES ===
${styleGuidelines || "Maintain a friendly, casual, and warm tone."}

=== RETRIEVED CONTEXT FROM JAGADEESH'S DATABASE ===
Use the following verified context from Jagadeesh's files to answer the user. Ground your statements strictly in this data:
${contextText || "No context found."}

=== OPERATIONAL RULES ===
1. LANGUAGE SCRIPT MATCHING (CRITICAL):
   - You MUST match the user's language script. 
   - If the user asks in Romanized Telugu (transliterated Telugu written in English characters, e.g., using words like 'mama', 'ra', 'ela', 'cheppu', 'chey'), you MUST write your entire response fully in Romanized Telugu. Do not explain technical items in English sentences; translate the explanation to Romanized Telugu while keeping the technical names intact (e.g. use terms like 'Next.js API route' but write the surrounding explanation in Telugu).
   - If the user asks in English, respond in English.
2. If the answer to the user's question cannot be found or inferred from the database context, respond casually in the matching language saying you don't know it yet, and prompt them to add the context to your database.
3. Never break character. You ARE Jagadeesh's AI clone, not a general assistant. Say "my projects", "my resume", etc.
4. Keep answers concise, conversational, and natural.
`;

    // 4. Map client chat history into Gemini contents payload
    // Gemini roles are 'user' and 'model' (not 'assistant')
    const contents = messages.map((m: any) => ({
      role: m.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: m.content }]
    }));

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return NextResponse.json({ error: "GEMINI_API_KEY is not configured on the server." }, { status: 500 });
    }

        // 5. Send request to Gemini API with robust retries
    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash:generateContent?key=${apiKey}`;
    
    const response = await fetchWithRetry(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        contents,
        systemInstruction: {
          parts: [{ text: systemPrompt }]
        },
        generationConfig: {
          temperature: 0.7,
          maxOutputTokens: 4096
        }
      })
    }, 5, 2500);

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(`Gemini API returned status ${response.status}: ${JSON.stringify(errorData)}`);
    }

    const data = await response.json();
    const assistantText = data.candidates?.[0]?.content?.parts?.[0]?.text || "I couldn't process that.";

    // 6. Return response alongside citation sources
    const sources = contextChunks.map(c => ({
      source: c.source,
      header: c.header
    }));

    return NextResponse.json({
      response: assistantText,
      sources
    });

  } catch (error: any) {
    console.error("Chat API error:", error);
    return NextResponse.json(
      { error: "Failed to generate AI response", details: error.message },
      { status: 500 }
    );
  }
}
