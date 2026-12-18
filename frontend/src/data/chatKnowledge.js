// Chat widget knowledge base — compiled from the site's own content.
//
// SOURCE OF TRUTH: service titles, descriptions and cities come straight
// from frontend/src/mock.js (SERVICES / SERVICE_AREAS / COMPANY), so the
// widget can never drift from what the website itself says. The server-side
// AI prompt (frontend/api/chat.js) carries a compact copy of these facts;
// keep the two in sync when services, hours or coverage change.
//
// CONTENT RULES (standing business rules — do not weaken them):
// - 19 real services only. Window screens, tree trimming, fence, drywall
//   and gutter cleaning are MAKE-READY ONLY: they appear only inside a
//   make-ready / turnover context, never as standalone services.
// - Blinds = installation ONLY. Never claim to sell blinds; no curtains,
//   draperies, exterior shades or motorized blinds.
// - NO staining work ever. NO Buffalo grass (we do not install it in
//   Texas; for Austin lawns we work with Bermuda, St. Augustine, Zoysia).
// - Never invent prices, availability, coverage, licensing, insurance,
//   warranties or promises. Coverage is GL-only: never claim workers comp,
//   and never cite a license number (Texas has no state license for
//   general landscaping).

import { COMPANY, SERVICES, SERVICE_AREAS } from '../mock';

export { COMPANY, SERVICES, SERVICE_AREAS };

export const CHAT_PHONE_DISPLAY = COMPANY.phone; // (512) 518-1558
export const CHAT_PHONE_RAW = COMPANY.phoneRaw; // 5125181558
export const CHAT_EMAIL = COMPANY.email; // maintainitbandits@gmail.com
export const SERVICE_RADIUS_MILES = 50;

// The 12 service picker categories (per the chat-widget brief). Each maps
// to real service slugs on the site. `note` is shown in the picker so
// make-ready-only items are labelled honestly.
export const PICKER_CATEGORIES = [
  {
    id: 'lawn-landscaping',
    label: 'Lawn care and landscaping',
    note: '',
    slugs: ['lawn-mowing', 'landscaping', 'sod-installation', 'mulching', 'shrub-trimming', 'flower-bed-planting', 'yard-work', 'seasonal-cleanup', 'mulch-rock-installation'],
  },
  {
    id: 'fertilization',
    label: 'Lawn treatments and fertilization',
    note: '',
    slugs: ['fertilization'],
  },
  {
    id: 'yard-cleanups',
    label: 'Yard cleanups',
    note: '',
    slugs: ['seasonal-cleanup', 'junk-haul-off', 'yard-work'],
  },
  {
    id: 'property-maintenance',
    label: 'Property maintenance',
    note: '',
    slugs: ['property-maintenance'],
  },
  {
    id: 'make-ready',
    label: 'Rental make-ready and tenant turnovers',
    note: '',
    slugs: ['make-ready-services', 'tenant-turnover-services', 'cleaning', 'commercial-cleaning'],
  },
  {
    id: 'apartment',
    label: 'Apartment maintenance',
    note: '',
    slugs: ['make-ready-services', 'tenant-turnover-services'],
  },
  {
    id: 'pressure-washing',
    label: 'Pressure washing',
    note: '',
    slugs: ['pressure-washing'],
  },
  {
    id: 'blinds',
    label: 'Blinds installation',
    note: 'Installation only',
    slugs: ['blinds-installation'],
  },
  {
    id: 'window-screens',
    label: 'Window screens',
    note: 'As part of a make-ready',
    slugs: ['make-ready-services'],
  },
  {
    id: 'painting-drywall',
    label: 'Painting and drywall',
    note: 'As part of a make-ready',
    slugs: ['interior-painting', 'exterior-painting', 'make-ready-services'],
  },
  {
    id: 'fencing',
    label: 'Fencing',
    note: 'As part of a make-ready',
    slugs: ['make-ready-services'],
  },
  {
    id: 'commercial',
    label: 'Builder and commercial projects',
    note: '',
    slugs: [],
    commercial: true,
  },
];

export const COMMERCIAL_PROJECT_TYPES = [
  'New construction — blinds installation',
  'Apartment / multifamily make-ready',
  'Recurring property maintenance',
  'One-off commercial job',
  'Other commercial work',
];

// ---------------------------------------------------------------------------
// Business hours (America/Chicago), from COMPANY.hoursStructured.
// ---------------------------------------------------------------------------

const DAY_INDEX = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };

function partsInChicago(now) {
  const fmt = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/Chicago',
    weekday: 'short',
    hour: 'numeric',
    minute: 'numeric',
    hour12: false,
  });
  const parts = fmt.formatToParts(now);
  const get = (type) => parts.find((p) => p.type === type)?.value;
  let hour = parseInt(get('hour'), 10);
  if (hour === 24) hour = 0;
  return {
    weekday: DAY_INDEX[get('weekday')] ?? now.getDay(),
    minutes: hour * 60 + parseInt(get('minute'), 10),
  };
}

function minutesOf(hhmm) {
  const [h, m] = hhmm.split(':').map(Number);
  return h * 60 + m;
}

function fmtTime(hhmm) {
  const [h, m] = hhmm.split(':').map(Number);
  const ampm = h >= 12 ? 'PM' : 'AM';
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return `${h12}:${String(m).padStart(2, '0')} ${ampm}`;
}

export function getHoursStatus(now = new Date()) {
  const { weekday, minutes } = partsInChicago(now);
  const today = COMPANY.hoursStructured.find(
    (d) => DAY_INDEX[d.day.slice(0, 3)] === weekday
  );
  if (!today) return { open: false, line: 'We are closed today.' };
  const openMin = minutesOf(today.open);
  const closeMin = minutesOf(today.close);
  if (minutes >= openMin && minutes < closeMin) {
    return { open: true, line: `We are open now, until ${fmtTime(today.close)}.` };
  }
  if (minutes < openMin) {
    return { open: false, line: `We open today at ${fmtTime(today.open)}.` };
  }
  const tomorrow = COMPANY.hoursStructured.find(
    (d) => DAY_INDEX[d.day.slice(0, 3)] === (weekday + 1) % 7
  );
  return {
    open: false,
    line: `We are closed now. We open ${tomorrow ? `${tomorrow.day} at ${fmtTime(tomorrow.open)}` : 'during business hours'}.`,
  };
}

export const HOURS_LINE = 'Mon–Fri 7:00 AM–5:00 PM · Sat–Sun 9:00 AM–5:00 PM (Central)';

// ---------------------------------------------------------------------------
// Coverage: 12 cities + ~50-mile radius around Austin.
// ---------------------------------------------------------------------------

export function assessCoverage(text) {
  const t = (text || '').toLowerCase();
  const city = SERVICE_AREAS.find(
    (a) =>
      t.includes(a.slug.replace(/-/g, ' ')) ||
      t.includes(a.name.toLowerCase().replace(' tx', '')) ||
      t.includes(a.slug)
  );
  if (city) return { inArea: true, city: city.name, zip: '' };
  const zipMatch = t.match(/\b(\d{5})\b/);
  const zip = zipMatch ? zipMatch[1] : '';
  // Austin-area ZIPs: 787xx / 786xx, plus Taylor 76574. Anything else is
  // outside the usual area — we still take the details and confirm.
  if (zip && (/^(787|786)\d{2}$/.test(zip) || zip === '76574')) {
    return { inArea: true, city: text.trim(), zip };
  }
  return { inArea: false, city: text.trim(), zip };
}

// ---------------------------------------------------------------------------
// Local (deterministic, free) answers. Returns null when nothing matches,
// which is the signal to try the AI layer, then the guided fallback.
// ---------------------------------------------------------------------------

const SERVICE_KEYWORDS = [
  { re: /\b(mow|mowing|lawn care|lawn maintenance|edging)\b/, slug: 'lawn-mowing' },
  { re: /\b(landscap|garden bed|hardscap)\b/, slug: 'landscaping' },
  { re: /\b(fertiliz|fertilis|weed control|weed treatment|lawn treatment|pre-emergent|post-emergent)\b/, slug: 'fertilization' },
  { re: /\b(sod|new lawn|fresh lawn|grass install)\b/, slug: 'sod-installation' },
  { re: /\b(blind|shade|window covering)\b/, slug: 'blinds-installation' },
  { re: /\b(make.ready|make ready|unit turn|turnover|turn over)\b/, slug: 'make-ready-services' },
  { re: /\b(tenant|move.out clean|move.in clean|move out|move in)\b/, slug: 'tenant-turnover-services' },
  { re: /\b(pressure wash|power wash|driveway clean|house wash|soft wash)\b/, slug: 'pressure-washing' },
  { re: /\b(commercial clean|janitorial|office clean|dental.*clean|medical.*clean)\b/, slug: 'commercial-cleaning' },
  { re: /\b(cleaning|deep clean|house clean|maid)\b/, slug: 'cleaning' },
  { re: /\b(paint|painting)\b/, slug: 'interior-painting' },
  { re: /\b(mulch)\b/, slug: 'mulching' },
  { re: /\b(shrub|hedge|trimming bushes)\b/, slug: 'shrub-trimming' },
  { re: /\b(flower bed|flowerbed)\b/, slug: 'flower-bed-planting' },
  { re: /\b(seasonal|fall cleanup|spring cleanup|leaf)\b/, slug: 'seasonal-cleanup' },
  { re: /\b(junk|haul.off|brush|debris removal|trash.out|trash out)\b/, slug: 'junk-haul-off' },
  { re: /\b(property maintenance|maintenance contract|punch list)\b/, slug: 'property-maintenance' },
  { re: /\b(yard work|general yard)\b/, slug: 'yard-work' },
  { re: /\b(rock|decomposed granite|river rock)\b/, slug: 'mulch-rock-installation' },
];

export function serviceBySlug(slug) {
  return SERVICES.find((s) => s.slug === slug);
}

export function answerLocally(rawText) {
  const text = (rawText || '').toLowerCase().trim();
  if (!text) return null;

  if (/\b(hours?|open|close|when are you open|what time)\b/.test(text)) {
    return {
      text: `Our hours are ${HOURS_LINE}. You can reach us at ${CHAT_PHONE_DISPLAY} or ${CHAT_EMAIL} — and you can leave your details here any time and we'll follow up during business hours.`,
    };
  }
  if (/\b(phone|call|number|contact|email|reach you|talk to (someone|a person|human)|human|agent|real person)\b/.test(text)) {
    return {
      text: `You can call or text us at ${CHAT_PHONE_DISPLAY}, or email ${CHAT_EMAIL}. I'm an automated assistant here on the site, but a real person from the team follows up on every request. If you'd like, I can take your details right now.`,
    };
  }
  if (/\b(price|cost|how much|quote|estimate|rate|charge)\b/.test(text)) {
    return {
      text: `We give free estimates, and every quote depends on the job — the size of the property, the condition, and what's included. I don't want to guess a number. If you tell me what you need and where the property is, the team will confirm a real quote, usually within 24 hours. Want to start that?`,
    };
  }
  if (/\b(where|area|serve|service area|do you (come|work|cover)|zip|location|city|cities)\b/.test(text)) {
    return {
      text: `We serve Austin and the surrounding area — about 50 miles out — including ${SERVICE_AREAS.map((a) => a.name.replace(' TX', '')).join(', ')}. If your property is a little outside that, leave your details anyway and we'll confirm.`,
    };
  }
  if (/\b(stain|staining|deck stain|fence stain)\b/.test(text)) {
    return {
      text: `Staining isn't a service we offer. We do cover painting, cleanups, and make-ready work though — want me to help with one of those instead?`,
    };
  }
  if (/\b(buffalo)\b/.test(text)) {
    return {
      text: `We don't install Buffalo grass in Texas. For Austin lawns we work with Bermuda, St. Augustine, and Zoysia — happy to talk through sod or lawn care for your yard.`,
    };
  }
  if (/\b(insur|licensed|license|bonded)\b/.test(text)) {
    return {
      text: `We're a licensed and insured Texas business. For property managers, proof of insurance and a W-9 are available on request.`,
    };
  }
  if (/\b(warranty|guarantee)\b/.test(text)) {
    return {
      text: `We don't publish warranty terms — what's covered depends on the job. Share the details of your project and the team will confirm exactly what's included before any work starts.`,
    };
  }
  if (/\b(photo|picture|image)\b/.test(text)) {
    return {
      text: `You can text photos of the job to ${CHAT_PHONE_DISPLAY} after you send your request — just mention your name so we can match them up.`,
    };
  }
  if (/\b(availab|schedul|when can you|how soon|book)\b/.test(text)) {
    return {
      text: `Scheduling depends on the job and the week. Leave your details — what you need, where, and when you'd like it done — and we'll confirm a time, usually within 24 hours.`,
    };
  }
  if (/\b(services|what do you do|offer)\b/.test(text)) {
    return {
      text: `We do lawn mowing and maintenance, landscaping, fertilization and weed control, sod, property maintenance, rental make-readys and tenant turnovers, cleaning, pressure washing, blinds installation, painting, mulching, and junk haul-off — all around Austin. What do you need help with?`,
    };
  }
  for (const { re, slug } of SERVICE_KEYWORDS) {
    if (re.test(text)) {
      const s = serviceBySlug(slug);
      if (!s) continue;
      return {
        text: `${s.title}: ${s.short} Want a free estimate for it, or do you have a question about it first?`,
        links: [{ label: `See ${s.title}`, href: `/services/${s.slug}` }],
      };
    }
  }
  return null;
}

// ---------------------------------------------------------------------------
// Analytics — fires through the existing gtag setup (public/index.html).
// No second GA tag is added. Silently no-ops when gtag is absent.
// ---------------------------------------------------------------------------

export function trackChatEvent(name, params = {}) {
  try {
    if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
      window.gtag('event', name, { ...params });
    }
  } catch (e) {
    // Analytics must never break the chat.
  }
}

// ---------------------------------------------------------------------------
// Transcript condensing for the CRM notes field (createlead notes cap:
// 2000 chars). Keeps the beginning and the end, trims the middle.
// ---------------------------------------------------------------------------

export function condenseTranscript(messages, maxChars = 1500) {
  const lines = (messages || [])
    .filter((m) => m && m.text)
    .map((m) => `${m.role === 'user' ? 'Visitor' : 'Bandits'}: ${String(m.text).replace(/\s+/g, ' ').trim()}`);
  const full = lines.join('\n');
  if (full.length <= maxChars) return full;
  const head = Math.floor(maxChars * 0.45);
  const tail = maxChars - head - 15;
  return `${full.slice(0, head)}\n…[trimmed]…\n${full.slice(full.length - tail)}`;
}

export function normalizePhone(raw) {
  const digits = String(raw || '').replace(/\D/g, '');
  return digits.length >= 7 ? digits : '';
}

// ---------------------------------------------------------------------------
// Free-form contact capture — the fix for the "We've got your number" bug.
//
// A visitor who drops a name + phone as a plain chat message (e.g. "Mike
// 9049049044") used to get that text sent to the AI as a question, and the
// AI would invent a confirmation ("We've got your number…") while nothing
// was ever sent to the team. extractFreeformContact spots that case BEFORE
// the message reaches the AI so the widget can offer to send the details
// for real (see ChatWidget.jsx: pendingContact).
//
// Returns { name, phone, originalText } or null when no phone is present.
// The phone regex needs a 7+ digit run bounded by non-digits, so a ZIP+4
// ("78753-1234") or a short number ("1200 sq ft") does not false-positive.
// The name is only taken when what is left after removing the phone is
// plain name words ("Mike") or a "my name is …" phrase — anything else
// (a sentence, an address, a question) leaves name blank and the team
// still gets the visitor's exact words as the message.
// ---------------------------------------------------------------------------

const PHONE_CANDIDATE_RE = /(?<!\d)(?:\+?1[\s.\-]?)?(?:\(?\d{3}\)?[\s.\-]?)?\d{3}[\s.\-]?\d{4}(?!\d)/;
const LEADING_GREETING_RE = /^(hi|hello|hey|good\s+(morning|afternoon|evening)|yo)\b[,\s]*/i;
const NAME_WORD_RE = /^[A-Za-z][A-Za-z'’-]*$/;

// The phone-candidate regex, on its own: finds a phone number typed
// inside a longer sentence ("my number is 512-555-0100", "call me at …")
// without corrupting it the way a strip-all-non-digits pass would
// ("after 5pm" must not become part of the number). Returns the digits
// or null. Never returns the business's own number.
export function findPhone(rawText) {
  const text = String(rawText || '');
  const match = text.match(PHONE_CANDIDATE_RE);
  if (!match) return null;
  const phone = normalizePhone(match[0]);
  if (!phone || phone === CHAT_PHONE_RAW) return null;
  return phone;
}

export function extractFreeformContact(rawText) {
  const text = String(rawText || '');
  const phone = findPhone(text);
  if (!phone) return null;
  const match = text.match(PHONE_CANDIDATE_RE);
  const rest = (text.slice(0, match.index) + text.slice(match.index + match[0].length))
    .replace(/[,\s]+/g, ' ')
    .replace(LEADING_GREETING_RE, '')
    .trim();
  let name = '';
  const words = rest ? rest.split(' ') : [];
  if (words.length >= 1 && words.length <= 3 && rest.length <= 40 && words.every((w) => NAME_WORD_RE.test(w))) {
    name = rest;
  } else {
    const said = rest.match(/\bmy name is ([A-Za-z][A-Za-z'’-]*)(?: ([A-Za-z][A-Za-z'’-]*))?/i);
    if (said) name = [said[1], said[2]].filter(Boolean).join(' ');
  }
  return { name, phone, originalText: text.trim() };
}

// ---------------------------------------------------------------------------
// In-chat detail capture — the fix for the "offered, then refused" gap.
//
// The AI offers to take details right here in chat ("I can take your
// details right now"), but the pre-fix widget sent the visitor's "Yes
// please" back to the AI, which refused ("I'm not able to capture contact
// info here"). These helpers spot the affirmative reply to that offer
// BEFORE it reaches the AI so the widget can run the short name → phone →
// confirm capture instead (see ChatWidget.jsx: capture).
// ---------------------------------------------------------------------------

// A bare affirmative, optionally with "please" / "sounds good" / "go ahead".
// Anchored: "No thanks" and "yes, but…" do not match.
const AFFIRMATIVE_RE = /^(yes|yeah|yep|yup|sure|ok|okay|please|sounds good|go ahead|please do|that works|absolutely|of course|let'?s do it|i'?d like that|i would like that)( please)?[.!]*$/i;

export function isAffirmative(rawText) {
  return AFFIRMATIVE_RE.test(String(rawText || '').trim());
}

// Did the most recent assistant message offer to take the visitor's
// details, or offer the free-estimate flow as the way to leave them?
// Checks the message text plus any quick-reply choice labels on it, so
// the "Leave my details" fallback chip counts too. The greeting's own
// "get a free estimate" offer counts — a "yes" right after opening the
// chat reasonably means "yes, take my details".
export function lastAssistantOfferedDetails(messages) {
  const last = [...(messages || [])]
    .reverse()
    .find((m) => m && m.role === 'assistant' && m.text && !m.typing);
  if (!last) return false;
  const parts = [last.text];
  if (Array.isArray(last.choices)) {
    for (const c of last.choices) {
      if (c && c.label) parts.push(c.label);
    }
  }
  const t = parts.join(' ').toLowerCase();
  if (t.includes('details') && /\b(take|leave|share)\b/.test(t)) return true;
  if (/\bleave your name and number\b/.test(t)) return true;
  if (/free[- ]estimate/.test(t) && /\b(get|start|use|try|begin|go)\b/.test(t)) return true;
  return false;
}
