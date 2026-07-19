import fs from 'fs';
import path from 'path';

// Define structures
export interface KnowledgeChunk {
  id: string;
  source: string;
  header: string;
  content: string;
  embedding?: number[];
}

const KNOWLEDGE_DIR = path.join(process.cwd(), 'src/data/knowledge');
const EMBEDDINGS_CACHE_FILE = path.join(process.cwd(), 'src/data/embeddings.json');

// Helper to fetch embedding vector from Google Gemini API
export async function getEmbedding(text: string, retries = 5, delay = 2000): Promise<number[]> {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY is not defined in your environment variables.");
  }

  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-embedding-2:embedContent?key=${apiKey}`;

  for (let i = 0; i < retries; i++) {
    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: "models/gemini-embedding-2",
          content: {
            parts: [{ text }]
          }
        })
      });

      if (response.status === 429) {
        console.warn(`Embedding API rate limited (429). Retrying in ${delay}ms... (Attempt ${i + 1}/${retries})`);
        await new Promise(res => setTimeout(res, delay));
        delay *= 2;
        continue;
      }

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(`Gemini Embedding API returned status ${response.status}: ${JSON.stringify(errorData)}`);
      }

      const result = await response.json();
      return result.embedding.values;
    } catch (err: any) {
      if (i === retries - 1) throw err;
      console.warn(`Embedding fetch failed: ${err.message}. Retrying in ${delay}ms... (Attempt ${i + 1}/${retries})`);
      await new Promise(res => setTimeout(res, delay));
      delay *= 2;
    }
  }
  throw new Error("Failed to fetch embedding after maximum retries");
}

// Function to split markdown text into semantic sections
export function chunkMarkdown(filename: string, text: string): KnowledgeChunk[] {
  const lines = text.split('\n');
  const chunks: KnowledgeChunk[] = [];
  
  let currentHeader = 'General';
  let currentContent: string[] = [];
  let sectionIndex = 0;

  for (const line of lines) {
    // If we hit a header level 2 or 3, flush the current chunk and start a new one
    if (line.startsWith('## ') || line.startsWith('### ')) {
      if (currentContent.length > 0 && currentContent.join('\n').trim()) {
        chunks.push({
          id: `${filename}-${sectionIndex++}`,
          source: filename,
          header: currentHeader,
          content: currentContent.join('\n').trim()
        });
      }
      currentHeader = line.replace(/^###?\s+/, '').trim();
      currentContent = [line]; // Include header in the content so the embedding captures it!
    } else {
      currentContent.push(line);
    }
  }

  // Flush remaining content
  if (currentContent.length > 0 && currentContent.join('\n').trim()) {
    chunks.push({
      id: `${filename}-${sectionIndex}`,
      source: filename,
      header: currentHeader,
      content: currentContent.join('\n').trim()
    });
  }

  return chunks;
}

// Custom flush helper since TypeScript needs standard syntax
function getCleanChunk(filename: string, header: string, content: string, index: number): KnowledgeChunk {
  return {
    id: `${filename}-${index}`,
    source: filename,
    header: header,
    content: content
  };
}

// Main ingestion function to load files and cache embeddings
export async function ingestKnowledge(): Promise<{ status: string; count: number }> {
  if (!fs.existsSync(KNOWLEDGE_DIR)) {
    fs.mkdirSync(KNOWLEDGE_DIR, { recursive: true });
  }

  const files = fs.readdirSync(KNOWLEDGE_DIR).filter(file => file.endsWith('.md'));
  let allChunks: KnowledgeChunk[] = [];
  let chunkIndex = 0;

  for (const file of files) {
    const filePath = path.join(KNOWLEDGE_DIR, file);
    const content = fs.readFileSync(filePath, 'utf-8');
    
    // Parse chunks
    const lines = content.split('\n');
    let currentHeader = 'General';
    let currentContent: string[] = [];
    
    for (const line of lines) {
      if (line.startsWith('## ') || line.startsWith('### ')) {
        if (currentContent.length > 0 && currentContent.join('\n').trim()) {
          allChunks.push({
            id: `${file}-${chunkIndex++}`,
            source: file,
            header: currentHeader,
            content: currentContent.join('\n').trim()
          });
        }
        currentHeader = line.replace(/^###?\s+/, '').trim();
        currentContent = [line];
      } else {
        currentContent.push(line);
      }
    }
    if (currentContent.length > 0 && currentContent.join('\n').trim()) {
      allChunks.push({
        id: `${file}-${chunkIndex++}`,
        source: file,
        header: currentHeader,
        content: currentContent.join('\n').trim()
      });
    }
  }

  // Fetch embeddings for each chunk
  console.log(`Ingesting ${allChunks.length} knowledge chunks...`);
  const finalChunks: KnowledgeChunk[] = [];
  
  for (const chunk of allChunks) {
    try {
      // Create a unified text block including the source & header for better matching context
      const textToEmbed = `Source: ${chunk.source}\nSection: ${chunk.header}\nContent:\n${chunk.content}`;
      const embedding = await getEmbedding(textToEmbed);
      finalChunks.push({
        ...chunk,
        embedding
      });
      // Add a small 250ms delay between calls to prevent rate limit overflow on free tier
      await new Promise(res => setTimeout(res, 250));
    } catch (err) {
      console.error(`Failed to embed chunk ${chunk.id}:`, err);
    }
  }

  // Save cache
  const cacheDir = path.dirname(EMBEDDINGS_CACHE_FILE);
  if (!fs.existsSync(cacheDir)) {
    fs.mkdirSync(cacheDir, { recursive: true });
  }
  fs.writeFileSync(EMBEDDINGS_CACHE_FILE, JSON.stringify(finalChunks, null, 2), 'utf-8');

  return {
    status: "success",
    count: finalChunks.length
  };
}

// Cosine similarity calculation helper
function cosineSimilarity(vecA: number[], vecB: number[]): number {
  let dotProduct = 0.0;
  let normA = 0.0;
  let normB = 0.0;
  for (let i = 0; i < vecA.length; i++) {
    dotProduct += vecA[i] * vecB[i];
    normA += vecA[i] * vecA[i];
    normB += vecB[i] * vecB[i];
  }
  if (normA === 0 || normB === 0) return 0;
  return dotProduct / (Math.sqrt(normA) * Math.sqrt(normB));
}

// Retrieval function to search local database
export async function queryKnowledge(query: string, limit = 4): Promise<KnowledgeChunk[]> {
  if (!fs.existsSync(EMBEDDINGS_CACHE_FILE)) {
    // Attempt auto-ingestion if cache is missing
    console.log("Embeddings cache missing. Ingesting database now...");
    await ingestKnowledge();
  }

  const cachedData = fs.readFileSync(EMBEDDINGS_CACHE_FILE, 'utf-8');
  const chunks: KnowledgeChunk[] = JSON.parse(cachedData);

  // Filter out chunks without valid embeddings
  const validChunks = chunks.filter(c => c.embedding && Array.isArray(c.embedding));
  if (validChunks.length === 0) {
    return [];
  }

  // Generate embedding for query
  const queryEmbed = await getEmbedding(query);

  // Compute similarity
  const rankedChunks = validChunks.map(chunk => {
    const similarity = cosineSimilarity(queryEmbed, chunk.embedding!);
    return {
      chunk,
      similarity
    };
  });

  // Sort descending and slice
  rankedChunks.sort((a, b) => b.similarity - a.similarity);
  return rankedChunks.slice(0, limit).map(item => item.chunk);
}
