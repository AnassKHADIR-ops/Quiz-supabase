import { GoogleGenAI } from "@google/genai";

function getEnvTrimmed(name) {
  return String(process.env[name] || "").trim().replace(/^["']|["']$/g, "");
}

function getGeminiApiKey() {
  return getEnvTrimmed("GEMINI_API_KEY") || getEnvTrimmed("GOOGLE_API_KEY");
}

function getGroqApiKey() {
  return getEnvTrimmed("GROQ_API_KEY");
}

function getOpenRouterApiKey() {
  return getEnvTrimmed("OPENROUTER_API_KEY");
}

export function getAiProviderStatus() {
  const gemini = getGeminiApiKey().length > 10;
  const groq = getGroqApiKey().length > 10;
  const openrouter = getOpenRouterApiKey().length > 10;
  return {
    gemini,
    groq,
    openrouter,
    anyConfigured: gemini || groq || openrouter,
    visionEnabled: gemini || openrouter,
  };
}

function parseModelChain(envVarName, defaults) {
  const raw = getEnvTrimmed(envVarName);
  if (!raw) return defaults;
  const custom = raw
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  return custom.length > 0
    ? [...custom, ...defaults.filter((d) => !custom.includes(d))]
    : defaults;
}

function withTimeout(promise, ms, label) {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error(`TIMEOUT_${label}_${ms}ms`)), ms);
    promise.then(
      (val) => {
        clearTimeout(timer);
        resolve(val);
      },
      (err) => {
        clearTimeout(timer);
        reject(err);
      }
    );
  });
}

/**
 * Provider Gemini (SDK officiel @google/genai — Interactions API).
 * Modèles actuels vérifiés : gemini-3.5-flash-lite, gemini-3.1-flash-lite.
 */
async function tryGemini(params, deadlineMs) {
  const apiKey = getGeminiApiKey();
  if (!apiKey) throw new Error("GEMINI_API_KEY non configurée");

  const models = parseModelChain("GEMINI_AI_MODELS", [
    "gemini-3.5-flash-lite",
    "gemini-3.1-flash-lite",
  ]);

  const ai = params.image
    ? new GoogleGenAI({ apiKey, apiVersion: "v1beta" })
    : new GoogleGenAI({ apiKey });

  const historyPrefix =
    params.history.length > 0
      ? `Historique récent de l'échange :\n${params.history
          .slice(-8)
          .map((m) => `${m.role === "user" ? "Étudiant" : "Tuteur IA"}: ${m.text}`)
          .join("\n\n")}\n\nNouvelle question de l'étudiant :\n`
      : "";

  const fullTextPrompt = `${historyPrefix}${params.userMessage}`;
  let lastError = null;

  for (const model of models) {
    const remainingMs = deadlineMs - Date.now();
    if (remainingMs < 3500) break;

    const input = params.image
      ? [
          { type: "text", text: fullTextPrompt },
          {
            type: "image",
            data: params.image.base64,
            mime_type: params.image.mimeType,
          },
        ]
      : fullTextPrompt;

    try {
      const interaction = await withTimeout(
        ai.interactions.create({
          model,
          system_instruction: params.systemInstruction,
          input,
          store: false,
        }),
        Math.min(params.image ? 18000 : 12000, remainingMs),
        `gemini_${model}`
      );

      const text = (interaction?.output_text || "").trim();
      if (text) {
        return { text, provider: "gemini", model };
      }
      lastError = new Error(`Réponse vide Gemini (${model})`);
    } catch (err) {
      lastError = err;
    }
  }

  throw lastError || new Error("Gemini indisponible");
}

/**
 * Provider Groq (repli texte ultra-rapide OpenAI-compatible).
 */
async function tryGroq(params, deadlineMs) {
  const apiKey = getGroqApiKey();
  if (!apiKey) throw new Error("GROQ_API_KEY non configurée");
  if (params.image) throw new Error("Groq réservé aux requêtes texte");

  const models = parseModelChain("GROQ_AI_MODELS", [
    "openai/gpt-oss-120b",
    "qwen/qwen3.8-27b",
    "llama-3.3-70b-versatile",
  ]);

  const messages = [
    { role: "system", content: params.systemInstruction },
    ...params.history.slice(-8).map((m) => ({
      role: m.role === "user" ? "user" : "assistant",
      content: m.text,
    })),
    { role: "user", content: params.userMessage },
  ];

  let lastError = null;
  for (const model of models) {
    const remainingMs = deadlineMs - Date.now();
    if (remainingMs < 3000) break;

    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), Math.min(11000, remainingMs));
      const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model,
          messages,
          temperature: 0.35,
          max_tokens: 1800,
        }),
        signal: controller.signal,
      });
      clearTimeout(timer);

      if (!res.ok) {
        const body = await res.text().catch(() => "");
        throw new Error(`Groq HTTP ${res.status}: ${body.slice(0, 140)}`);
      }
      const json = await res.json();
      const text = String(json?.choices?.[0]?.message?.content || "").trim();
      if (text) {
        return { text, provider: "groq", model };
      }
      lastError = new Error(`Réponse vide Groq (${model})`);
    } catch (err) {
      lastError = err;
    }
  }

  throw lastError || new Error("Groq indisponible");
}

/**
 * Provider OpenRouter (repli texte & vision multimodale).
 */
async function tryOpenRouter(params, deadlineMs) {
  const apiKey = getOpenRouterApiKey();
  if (!apiKey) throw new Error("OPENROUTER_API_KEY non configurée");

  const models = parseModelChain("OPENROUTER_AI_MODELS", ["openrouter/free"]);

  const userContent = params.image
    ? [
        { type: "text", text: params.userMessage },
        {
          type: "image_url",
          image_url: {
            url: `data:${params.image.mimeType};base64,${params.image.base64}`,
          },
        },
      ]
    : params.userMessage;

  const messages = [
    { role: "system", content: params.systemInstruction },
    ...params.history.slice(-6).map((m) => ({
      role: m.role === "user" ? "user" : "assistant",
      content: m.text,
    })),
    { role: "user", content: userContent },
  ];

  let lastError = null;
  for (const model of models) {
    const remainingMs = deadlineMs - Date.now();
    if (remainingMs < 3500) break;

    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), Math.min(16000, remainingMs));
      const res = await fetch("https://openrouter.ai/api/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${apiKey}`,
          "HTTP-Referer": "https://quiz.anasskhadir.com",
          "X-Title": "Tuteur IA Maths CPGE — Pr. Anass Khadir",
        },
        body: JSON.stringify({
          model,
          messages,
          temperature: 0.35,
          max_tokens: 1800,
        }),
        signal: controller.signal,
      });
      clearTimeout(timer);

      if (!res.ok) {
        const body = await res.text().catch(() => "");
        throw new Error(`OpenRouter HTTP ${res.status}: ${body.slice(0, 140)}`);
      }
      const json = await res.json();
      const text = String(json?.choices?.[0]?.message?.content || "").trim();
      if (text) {
        return { text, provider: "openrouter", model: json?.model || model };
      }
      lastError = new Error(`Réponse vide OpenRouter (${model})`);
    } catch (err) {
      lastError = err;
    }
  }

  throw lastError || new Error("OpenRouter indisponible");
}

/**
 * Routeur résilient avec bascule automatique :
 * - Avec photo : Gemini Vision → OpenRouter Vision
 * - Sans photo : Gemini → Groq → OpenRouter
 */
export async function generateAiReply(params) {
  const deadlineMs = Date.now() + 26000;
  const errors = [];

  const chain = params.image
    ? [
        { name: "gemini", fn: tryGemini },
        { name: "openrouter", fn: tryOpenRouter },
      ]
    : [
        { name: "gemini", fn: tryGemini },
        { name: "groq", fn: tryGroq },
        { name: "openrouter", fn: tryOpenRouter },
      ];

  for (const step of chain) {
    if (deadlineMs - Date.now() < 2500) break;
    try {
      return await step.fn(params, deadlineMs);
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      errors.push(`${step.name}: ${msg}`);
    }
  }

  throw new Error(`Tous les fournisseurs IA ont échoué (${errors.join(" | ")})`);
}
