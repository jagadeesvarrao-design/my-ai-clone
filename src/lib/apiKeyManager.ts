// API Key Manager for Gemini Key Rotation
// Rotates through multiple API keys to bypass rate limits and increase quota ceiling

let currentKeyIndex = 0;

export function getApiKeys(): string[] {
  const keys: string[] = [];

  // 1. Check for comma-separated GEMINI_API_KEYS
  if (process.env.GEMINI_API_KEYS) {
    const split = process.env.GEMINI_API_KEYS.split(',').map(k => k.trim()).filter(Boolean);
    keys.push(...split);
  }

  // 2. Check for individual env vars GEMINI_API_KEY, GEMINI_API_KEY_2, GEMINI_API_KEY_3, etc.
  if (process.env.GEMINI_API_KEY) {
    if (!keys.includes(process.env.GEMINI_API_KEY.trim())) {
      keys.push(process.env.GEMINI_API_KEY.trim());
    }
  }

  if (process.env.GEMINI_API_KEY_2) {
    if (!keys.includes(process.env.GEMINI_API_KEY_2.trim())) {
      keys.push(process.env.GEMINI_API_KEY_2.trim());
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

  return keys;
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

// Helper to fetch with exponential backoff AND key rotation on 429
export async function fetchWithKeyRotation(
  urlBuilder: (apiKey: string) => string,
  options: RequestInit,
  retries = 6,
  initialDelay = 1000
): Promise<Response> {
  const keys = getApiKeys();
  let delay = initialDelay;

  for (let attempt = 0; attempt < retries; attempt++) {
    const apiKey = getNextApiKey();
    const url = urlBuilder(apiKey);

    try {
      const response = await fetch(url, options);

      if (response.ok) {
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
    } catch (err: any) {
      if (attempt === retries - 1) throw err;
      console.warn(`Network fetch failed: ${err.message}. Rotating key and retrying in ${delay}ms... (Attempt ${attempt + 1}/${retries})`);
      await new Promise(res => setTimeout(res, delay));
      delay *= 1.5;
    }
  }

  throw new Error("Failed to fetch after maximum retries across all rotated API keys");
}
