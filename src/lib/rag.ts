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

import { fetchWithKeyRotation } from '@/lib/apiKeyManager';

// Helper to fetch embedding vector from Google Gemini API
export async function getEmbedding(text: string, retries = 5, delay = 1000): Promise<number[]> {
  const urlBuilder = (key: string) =>
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-embedding-2:embedContent?key=${key}`;

  const response = await fetchWithKeyRotation(
    urlBuilder,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'models/gemini-embedding-2',
        content: {
          parts: [{ text }]
        }
      })
    },
    retries,
    delay
  );

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(`Gemini Embedding API returned status ${response.status}: ${JSON.stringify(errorData)}`);
  }

  const result = await response.json();
  return result.embedding.values;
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

// Main ingestion function to load files and cache embeddings
export async function ingestKnowledge(): Promise<{ status: string; count: number }> {
  if (!fs.existsSync(KNOWLEDGE_DIR)) {
    fs.mkdirSync(KNOWLEDGE_DIR, { recursive: true });
  }

  const files = fs.readdirSync(KNOWLEDGE_DIR).filter(file => file.endsWith('.md'));
  const allChunks: KnowledgeChunk[] = [];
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

// Module-level cache to avoid re-reading and parsing embeddings.json on every request
let cachedValidChunks: Array<KnowledgeChunk & { projectTag?: string }> | null = null;

const PROJECT_ALIASES: Array<{ keywords: string[]; project: string }> = [
  { keywords: ['converta', 'file-converter', 'document-converter', 'wasm converter'], project: 'document-converter' },
  { keywords: ['zenresume', 'resume-builder', 'resume builder'], project: 'resume-builder' },
  { keywords: ['queryai', 'text-to-sql', 'text to sql', 'sql'], project: 'text-to-sql' },
  { keywords: ['promptlabs', 'prompt labs', 'prompt-lab', 'prompt lab'], project: 'prompt-lab' },
  { keywords: ['passport', 'swaraj', 'hckerton', 'passport-seva'], project: 'passport-seva-ai' },
  { keywords: ['omnigraph', 'website-builder', 'dag'], project: 'omnigraph_agent_os' },
  { keywords: ['aneevarp', 'aneevarpsolutions', 'holding'], project: 'aneevarp-solutions-backend' },
  { keywords: ['aspect', 'aspect-change', 'aspect ratio', 'resizer'], project: 'aspect-change' },
  { keywords: ['fontivo', 'font', 'png asset'], project: 'fontivo' },
  { keywords: ['techprep', 'techprep-ai', 'pyodide', 'mock interview'], project: 'techprep-ai' },
  { keywords: ['delivery', 'delivery_app', 'snitch', 'offtake', 'logistics'], project: 'delivery_app' },
  { keywords: ['job search', 'job-search-agent', 'kanban'], project: 'job-search-agent' },
  { keywords: ['pdf chatbot', 'pdf-chatbot', 'visual citation', 'fitz', 'pymupdf'], project: 'pdf-chatbot' },
  { keywords: ['crm', 'sales', 'ai-sales-agent', 'hubspot'], project: 'ai-sales-agent' },
  { keywords: ['multi_agent_factory', 'multi-agent', 'crewai', 'workforce'], project: 'multi_agent_factory' },
  { keywords: ['jarvis', 'voice assistant'], project: 'jarvis' },
  { keywords: ['roadmap', 'learning-website', 'ai-engineer-roadmap'], project: 'ai-engineer-roadmap' },
  { keywords: ['freelance', 'freelancer-portfolio'], project: 'freelance-portfolio' },
  { keywords: ['coffee', 'coffee_roastery'], project: 'coffee_roastery_test' },
  { keywords: ['glow', 'finger', 'glow-finger-draw'], project: 'glow-finger-draw' },
  { keywords: ['trend', 'tech-trend-scout'], project: 'tech-trend-scout' },
  { keywords: ['ultron', 'sagar'], project: 'ultron-by-sagar-builds' },
  { keywords: ['ai clone', 'digital twin', 'my-ai-clone', 'personal-ai-clone', 'rag'], project: 'my_ai_clone_project' }
];

function loadCachedChunks(): Array<KnowledgeChunk & { projectTag?: string }> {
  if (cachedValidChunks) return cachedValidChunks;

  const cachedData = fs.readFileSync(EMBEDDINGS_CACHE_FILE, 'utf-8');
  const chunks: KnowledgeChunk[] = JSON.parse(cachedData);
  let currentProject = '';

  cachedValidChunks = chunks
    .filter(c => c.embedding && Array.isArray(c.embedding))
    .map(c => {
      if (c.source === 'projects_deep_dive.md') {
        const match = c.content.match(/^## Project:\s*(.+)$/m);
        if (match) {
          currentProject = match[1].trim().toLowerCase();
        }
        return { ...c, projectTag: currentProject };
      }
      if (c.source === 'my_ai_clone_project.md') {
        return { ...c, projectTag: 'my_ai_clone_project' };
      }
      return { ...c };
    });

  return cachedValidChunks;
}

// Retrieval function to search local database using hybrid semantic + project-entity scoring
export async function queryKnowledge(query: string, limit = 8): Promise<KnowledgeChunk[]> {
  if (!fs.existsSync(EMBEDDINGS_CACHE_FILE)) {
    console.log("Embeddings cache missing. Ingesting database now...");
    await ingestKnowledge();
    cachedValidChunks = null;
  }

  const validChunks = loadCachedChunks();
  if (validChunks.length === 0) {
    return [];
  }

  const queryEmbed = await getEmbedding(query);
  const qLower = query.toLowerCase();
  const queryTokens = Array.from(
    new Set(
      qLower
        .replace(/[^a-z0-9_-]+/g, ' ')
        .split(/\s+/)
        .filter(t => t.length >= 3 && !['the', 'and', 'for', 'with', 'that', 'this', 'what', 'how', 'your', 'you', 'are', 'about', 'tell', 'explain', 'project', 'projects'].includes(t))
    )
  );

  const matchedProjects = new Set<string>();
  for (const alias of PROJECT_ALIASES) {
    if (alias.keywords.some(kw => qLower.includes(kw))) {
      matchedProjects.add(alias.project);
    }
  }

  const wantsLinksOrOverview = /\b(link|links|live|demo|url|github|repo|all projects|list|how many|portfolio)\b/i.test(qLower);

  const rankedChunks = validChunks.map(chunk => {
    const similarity = cosineSimilarity(queryEmbed, chunk.embedding!);
    let boost = 0;

    // Project tag boost ensures sub-chunks (tech stack, directory tree, features) surface together
    if (chunk.projectTag && matchedProjects.has(chunk.projectTag)) {
      boost += 0.22;
    }

    // Keyword overlap boost in header + content
    const searchable = `${chunk.header} ${chunk.content}`.toLowerCase();
    let tokenHits = 0;
    for (const token of queryTokens) {
      if (searchable.includes(token)) tokenHits++;
    }
    boost += Math.min(tokenHits * 0.035, 0.14);

    // Ensure link table / projects overview surfaces when links or project lists are requested
    if (chunk.source === 'projects.md' && (wantsLinksOrOverview || matchedProjects.size > 0)) {
      boost += chunk.header.includes('Quick Reference') ? 0.16 : 0.08;
    }

    return {
      chunk,
      score: similarity + boost
    };
  });

  rankedChunks.sort((a, b) => b.score - a.score);
  return rankedChunks.slice(0, limit).map(item => item.chunk);
}
