/* =========================================================
   Math Dost v2.0 - Serverless Free AI Proxy Template
   Cloudflare Pages Functions format (onRequestPost).

   IMPORTANT HOSTING PATHS:
   - Cloudflare Pages: move/copy this file to functions/api/ai-tutor.js
     so it automatically serves POST /api/ai-tutor.
   - Vercel: adapt the export to:
     export default async function handler(req, res) { ... }

   Required Environment Variables (configure in host dashboard,
   NEVER commit real API keys to GitHub):
   - AI_API_URL   (e.g., https://api.groq.com/openai/v1/chat/completions)
   - AI_API_KEY   (your free-tier provider API key)
   - AI_MODEL     (current free-tier model ID from your provider)
   ========================================================= */

const MAX_MESSAGES = 10;
const MAX_CONTENT_LEN = 1000;

const LANG_RULES = {
    roman_ur: "Reply strictly in simple, friendly Roman Urdu (using English alphabet letters).",
    sd: "Reply strictly in simple, warm Sindhi script (سنڌي).",
    pa: "Reply strictly in simple, warm Pakistani Punjabi Shahmukhi script (پنجابی). Do NOT use Gurmukhi.",
    en: "Reply strictly in simple, clear English suitable for ages 6-12."
};

function jsonResponse(body, status = 200) {
    return new Response(JSON.stringify(body), {
        status,
        headers: { "Content-Type": "application/json" }
    });
}

export async function onRequestPost(context) {
    const { request, env } = context;

    if (!env.AI_API_URL || !env.AI_API_KEY || !env.AI_MODEL) {
        return jsonResponse(
            { error: "AI environment variables (AI_API_URL, AI_API_KEY, AI_MODEL) are not configured." },
            503
        );
    }

    let body;
    try {
        body = await request.json();
    } catch (_err) {
        return jsonResponse({ error: "Invalid JSON payload." }, 400);
    }

    const lang = LANG_RULES[body?.lang] ? body.lang : "roman_ur";
    const incoming = Array.isArray(body?.messages) ? body.messages : [];

    const sanitizedMessages = incoming
        .slice(-MAX_MESSAGES)
        .filter((m) => m && (m.role === "user" || m.role === "assistant") && typeof m.content === "string")
        .map((m) => ({
            role: m.role,
            content: m.content.trim().slice(0, MAX_CONTENT_LEN)
        }))
        .filter((m) => m.content.length > 0);

    if (sanitizedMessages.length === 0) {
        return jsonResponse({ error: "No valid messages provided." }, 400);
    }

    const systemPrompt =
        "You are Math Dost, a warm and encouraging primary-school math tutor for ages 6-12 in Pakistan. " +
        LANG_RULES[lang] +
        " Keep explanations short, friendly, and organized into numbered steps.";

    try {
        const upstream = await fetch(env.AI_API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${env.AI_API_KEY}`
            },
            body: JSON.stringify({
                model: env.AI_MODEL,
                temperature: 0.3,
                max_tokens: 450,
                messages: [{ role: "system", content: systemPrompt }, ...sanitizedMessages]
            })
        });

        if (!upstream.ok) {
            return jsonResponse({ error: `Upstream AI provider returned HTTP ${upstream.status}.` }, 502);
        }

        const data = await upstream.json();
        const reply = data?.choices?.[0]?.message?.content;

        if (typeof reply !== "string" || !reply.trim()) {
            return jsonResponse({ error: "Upstream AI returned an empty response." }, 502);
        }

        return jsonResponse({ reply: reply.trim(), lang });
    } catch (_err) {
        return jsonResponse({ error: "Failed to contact upstream AI provider." }, 502);
    }
}
