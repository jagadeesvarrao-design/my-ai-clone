import fs from 'fs';
import path from 'path';

// API Key Manager for Gemini Key Rotation
// Rotates through multiple API keys to bypass rate limits and increase quota ceiling

let currentKeyIndex = 0;
const invalidKeys = new Set<string>();

function readDotEnvLocalKeys(): string[] {
  const keys: string[] = [];
  try {
    const envPath = path.join(process.cwd(), '.env.local');
    if (!fs.existsSync(envPath)) return keys;

    const lines = fs.readFileSync(envPath, 'utf-8').split(/\r?\n/);
    for (const line of lines) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith('#')) continue;
      const eqIdx = trimmed.indexOf('=');
      if (eqIdx === -1) continue;

      const name = trimmed.slice(0, eqIdx).trim();
      const rawVal = trimmed.slice(eqIdx + 1).trim().replace(/^['"]|['"]$/g, '');
      if (!name.startsWith('GEMINI_API_KEY') || !rawVal) continue;

      if (name === 'GEMINI_API_KEYS') {
        for (const part of rawVal.split(',')) {
          const clean = part.trim();
          if (clean && !keys.includes(clean)) keys.push(clean);
        }
      } else if (!keys.includes(rawVal)) {
        keys.push(rawVal);
      }
    }
  } catch {
    // Ignore file read errors in serverless/edge environments
  }
  return keys;
}

export function getApiKeys(): string[] {
  const keys: string[] = [];

  // Prefer .env.local keys first locally so stale OS-level GEMINI_API_KEY doesn't shadow project keys
  for (const localKey of readDotEnvLocalKeys()) {
    if (!keys.includes(localKey)) {
      keys.push(localKey);
    }
  }

  // 1. Check for comma-separated GEMINI_API_KEYS
  if (process.env.GEMINI_API_KEYS) {
    for (const part of process.env.GEMINI_API_KEYS.split(',')) {
      const clean = part.trim();
      if (clean && !keys.includes(clean)) {
        keys.push(clean);
      }
    }
  }

  // 2. Check for individual env vars GEMINI_API_KEY, GEMINI_API_KEY_2, GEMINI_API_KEY_3, etc.
  if (process.env.GEMINI_API_KEY) {
    const clean = process.env.GEMINI_API_KEY.trim();
    if (clean && !keys.includes(clean)) {
      keys.push(clean);
    }
  }

  if (process.env.GEMINI_API_KEY_2) {
    const clean = process.env.GEMINI_API_KEY_2.trim();
    if (clean && !keys.includes(clean)) {
      keys.push(clean);
    }
  }

  let i = 3;
  while (process.env[`GEMINI_API_KEY_${i}`]) {
    const k = process.env[`GEMINI_API_KEY_${i}`]?.trim();
    if (k && !keys.includes(k)) {
      keys.push(k);
    }
    i++;
  }

  const healthyKeys = keys.filter(k => !invalidKeys.has(k));
  return healthyKeys.length > 0 ? healthyKeys : keys;
}

// Get the next API key in round-robin order
export function getNextApiKey(): string {
  const keys = getApiKeys();
  if (keys.length === 0) {
    throw new Error("No GEMINI_API_KEY or GEMINI_API_KEYS configured in environment.");
  }

  const key = keys[currentKeyIndex % keys.length];
  currentKeyIndex = (currentKeyIndex + 1) % keys.length;
  return key;
}

// Helper to fetch with exponential backoff AND key rotation on 429/5xx or invalid-key responses
export async function fetchWithKeyRotation(
  urlBuilder: (apiKey: string) => string,
  options: RequestInit,
  retries = 6,
  initialDelay = 1000
): Promise<Response> {
  let delay = initialDelay;

  for (let attempt = 0; attempt < retries; attempt++) {
    const apiKey = getNextApiKey();
    const url = urlBuilder(apiKey);

    try {
      const response = await fetch(url, options);

      if (response.ok) {
        return response;
      }

      // If an API key is invalid/unauthorized, quarantine it and immediately try the next key
      if (response.status === 400 || response.status === 401 || response.status === 403) {
        const cloned = response.clone();
        const errText = await cloned.text().catch(() => '');
        if (/API_KEY_INVALID|API key not valid|PERMISSION_DENIED|UNAUTHENTICATED/i.test(errText)) {
          invalidKeys.add(apiKey);
          console.warn(`Quarantined invalid Gemini API key and rotating immediately (Attempt ${attempt + 1}/${retries}).`);
          continue;
        }
        return response;
      }

      // If rate limited (429) or server error (5xx), log warning and retry with NEXT key
      if (response.status === 429 || response.status >= 500) {
        console.warn(
          `Gemini API returned ${response.status} with key index ${currentKeyIndex}. Rotating key and retrying in ${delay}ms... (Attempt ${attempt + 1}/${retries})`
        );
        await new Promise(res => setTimeout(res, delay));
        delay *= 1.5;
        continue;
      }

      return response;
    } catch (err: unknown) {
      if (attempt === retries - 1) throw err;
      const msg = err instanceof Error ? err.message : 'Unknown error';
      console.warn(`Network fetch failed: ${msg}. Rotating key and retrying in ${delay}ms... (Attempt ${attempt + 1}/${retries})`);
      await new Promise(res => setTimeout(res, delay));
      delay *= 1.5;
    }
  }

  throw new Error("Failed to fetch after maximum retries across all rotated API keys");
}
