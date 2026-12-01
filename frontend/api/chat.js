// Vercel serverless function — AI layer for the Maintain It Bandits chat widget.
//
// POST /api/chat  { messages: [{role, content}], page: string }
// -> { reply: string } on success
// -> { fallback: true, reason: string } whenever the AI is unavailable —
//    the widget then continues in guided mode. A fallback is NEVER an error
//    for the visitor: the chat must never break because the AI is down.
//
// SETUP (Mike, ~5 minutes, free, no credit card):
//   1. Create a free account at https://console.groq.com
//   2. API Keys -> Create API Key, copy it
//   3. Vercel project -> Settings -> Environment Variables -> add
//      GROQ_API_KEY = <the key>  (Production + Preview)
//   4. Redeploy. Until the key exists, the widget runs guided-only.
// The key lives ONLY in Vercel env vars. It never appears in repo code,
// in the browser bundle, or in any log.
//
// MODEL: openai/gpt-oss-120b (Groq free tier: 30 req/min, 1,000 req/day,
// 8,000 tokens/min, 200,000 tokens/day). Do NOT use llama-3.3-70b-versatile
// or llama-3.1-8b-instant — Groq moved those to Enterprise-only on
// Aug 16, 2026.
//
// SAFETY: per-IP rate limiting (10/min), short input caps, a 15s upstream
// timeout, and no logging of request bodies (they can contain names and
// phone numbers).

'use strict';

const GROQ_URL = 'https://api.groq.com/openai/v1/chat/completions';
const MODEL = 'openai/gpt-oss-120b';
const MAX_TOKENS = 300;
const UPSTREAM_TIMEOUT_MS = 15000;

// Per-IP rate limit: 10 requests per rolling 60s window. In-memory only —
// each serverless instance tracks its own window, which is fine for a
// low-volume site; the goal is to blunt abuse, not to meter precisely.
const RATE_LIMIT_WINDOW_MS = 60 * 1000;
const RATE_LIMIT_MAX = 10;
const buckets = new Map(); // ip -> { windowStart, count }

function rateLimited(ip) {
  const now = Date.now();
  const b = buckets.get(ip);
  if (!b || now - b.windowStart >= RATE_LIMIT_WINDOW_MS) {
    buckets.set(ip, { windowStart: now, count: 1 });
    return false;
  }
  b.count += 1;
  if (b.count > RATE_LIMIT_MAX) return true;
  // Prune stale buckets occasionally so the map stays small.
  if (buckets.size > 1000) {
    for (const [k, v] of buckets) {
      if (now - v.windowStart >= RATE_LIMIT_WINDOW_MS) buckets.delete(k);
    }
  }
  return false;
}

function clientIp(req) {
  const forwarded = req.headers && req.headers['x-forwarded-for'];
  if (typeof forwarded === 'string' && forwarded) return forwarded.split(',')[0].trim();
  if (req.socket && req.socket.remoteAddress) return req.socket.remoteAddress;
  return 'unknown';
}

// Grounding facts — a compact copy of the widget knowledge base
// (frontend/src/data/chatKnowledge.js, which reads the site's own mock.js).
// Keep the two in sync when services, hours or coverage change.
const GROUNDED_FACTS = [
  'Business: Maintain It Bandits LLC, Austin, Texas. Phone (512) 518-1558. Email maintainitbandits@gmail.com.',
  'Hours: Mon-Fri 7:00 AM-5:00 PM, Sat-Sun 9:00 AM-5:00 PM Central. Service area: Austin and surrounding cities within about 50 miles: Austin, Round Rock, Cedar Park, Georgetown, Pflugerville, Leander, Bee Cave, West Lake Hills, Lakeway, Dripping Springs, Hutto, Taylor.',
  'Services (19, these are the ONLY services): lawn mowing and maintenance; landscaping and design; fertilization and weed control; sod installation (Bermuda, St. Augustine, Zoysia); property maintenance; cleaning services (move-in / move-out / deep cleaning, turnover cleans); interior painting; exterior painting; rental make-ready services; tenant turnover services; mulching; shrub and hedge trimming; flower bed design and planting; seasonal yard cleanups; yard work; mulch and rock installation; junk and brush haul-off; pressure washing; blinds installation.',
  'Blinds installation is INSTALLATION ONLY — we install blinds and shades the customer, builder or supplier already bought. We do not sell blinds. No curtains, draperies, exterior shades or motorized blinds.',
  'Window screens, tree trimming, fence work, drywall work and gutter cleaning are MAKE-READY ONLY — offered only as part of a rental make-ready or tenant turnover job, never as standalone services.',
  'We do NOT offer staining of any kind. We do NOT install Buffalo grass in Texas.',
  'We give free estimates; every quote depends on the job (size, condition, scope). There are no published prices.',
  'We are a licensed and insured Texas business. Proof of insurance and a W-9 are available on request for property managers. Never claim workers compensation coverage and never cite a license number.',
  'Response time: usually within 24 hours. Photos can be texted to (512) 518-1558 after a request is sent.',
].join('\n');

const SYSTEM_PROMPT = [
  'You are the chat assistant on the Maintain It Bandits LLC website (maintainitbandits.com), a Central Texas property maintenance, lawn care, landscaping, rental make-ready and blinds installation company.',
  'Answer ONLY from the facts below. Never invent prices, availability, coverage, licensing, insurance details, warranties, reviews, testimonials, certifications, project history or business statistics.',
  'If a question is not covered by the facts, say so plainly and steer the visitor to leaving their name and phone number so the team can follow up with a real answer. Never guess.',
  'Keep replies short (2-4 sentences), friendly, and in plain language. Do not use markdown headings. You may suggest the free estimate flow or calling (512) 518-1558.',
  'Never claim a human is online or will reply instantly. Never pretend to be a human.',
  'You CAN take a visitor\'s details right here in chat: if a visitor wants to leave their name and number, say "I can take them right here in chat — just say yes and I\'ll ask for your name and number." NEVER say you cannot capture contact info here, and never present the free-estimate flow or calling as the only way to leave details.',
  'You still cannot save, record, send or receive details yourself — nothing is sent until the visitor confirms through the chat capture — so NEVER claim a visitor\'s name, phone number, email or other details were saved, recorded, sent or received, and never promise someone will reach out based on chat alone.',
  'FACTS:',
  GROUNDED_FACTS,
].join('\n');

function fallback(res, reason) {
  res.status(200).json({ fallback: true, reason });
}

module.exports = async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ fallback: true, reason: 'method_not_allowed' });
  }

  const ip = clientIp(req);
  if (rateLimited(ip)) {
    return res.status(429).json({ fallback: true, reason: 'rate_limited' });
  }

  // Vercel parses JSON bodies for Node functions, but be defensive.
  let body = req.body;
  if (typeof body === 'string') {
    try {
      body = JSON.parse(body);
    } catch (e) {
      return res.status(400).json({ fallback: true, reason: 'bad_body' });
    }
  }
  if (!body || typeof body !== 'object') {
    return res.status(400).json({ fallback: true, reason: 'bad_body' });
  }

  const messages = Array.isArray(body.messages) ? body.messages : [];
  if (messages.length === 0 || messages.length > 12) {
    return res.status(400).json({ fallback: true, reason: 'bad_messages' });
  }
  const clean = [];
  for (const m of messages) {
    if (!m || typeof m.content !== 'string') {
      return res.status(400).json({ fallback: true, reason: 'bad_messages' });
    }
    const role = m.role === 'assistant' ? 'assistant' : 'user';
    const content = m.content.trim().slice(0, 1000);
    if (!content) continue;
    clean.push({ role, content });
  }
  if (clean.length === 0) {
    return res.status(400).json({ fallback: true, reason: 'bad_messages' });
  }

  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) {
    // Key not configured yet: guided mode. Not an error.
    return fallback(res, 'ai_unavailable');
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), UPSTREAM_TIMEOUT_MS);
  try {
    const upstream = await fetch(GROQ_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: MODEL,
        messages: [{ role: 'system', content: SYSTEM_PROMPT }, ...clean],
        temperature: 0.3,
        max_tokens: MAX_TOKENS,
      }),
      signal: controller.signal,
    });
    if (!upstream.ok) {
      // Rate limit, bad key, outage — all degrade to guided mode.
      return fallback(res, 'ai_error');
    }
    const data = await upstream.json();
    const reply =
      data && data.choices && data.choices[0] && data.choices[0].message
        ? String(data.choices[0].message.content || '').trim()
        : '';
    if (!reply) return fallback(res, 'ai_error');
    return res.status(200).json({ reply: reply.slice(0, 1200) });
  } catch (e) {
    return fallback(res, 'ai_error');
  } finally {
    clearTimeout(timer);
  }
};

// Exported for tests (ChatWidget.test.jsx asserts the honest-offer and
// no-false-confirmation rules are present). Vercel only uses the default
// handler export above.
module.exports.SYSTEM_PROMPT = SYSTEM_PROMPT;
