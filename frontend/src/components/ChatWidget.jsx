// ChatWidget — floating chat bubble + panel for maintainitbandits.com.
//
// HYBRID: a deterministic guided qualification flow (the money path) plus
// free-form questions answered first from the local knowledge base
// (src/data/chatKnowledge.js) and then, when available, by the AI layer
// (POST /api/chat, Groq — see frontend/api/chat.js). When the AI is
// unavailable the widget keeps working in guided mode; the chat never
// breaks because the AI is down.
//
// PERFORMANCE: this component is lazy-loaded from App.js (React.lazy), so
// its chunk downloads after first paint and it cannot hurt LCP. The panel
// only mounts when the bubble is opened.
//
// ACCESSIBILITY: dialog semantics, Escape to close, Tab trapped while
// open, focus returned to the bubble on close, aria-live messages, labels
// on every input, reduced-motion respected.
//
// LEADS: submitted to the same Formspree endpoint as the quote form
// (frontend/src/data/quote.js). Muse creates the CRM lead from the email.
// No live lead is ever submitted from a test — see ChatWidget.test.jsx.
//
// POSITIONING: the site already has a sticky call button bottom-right on
// desktop and a sticky call/text bar on mobile, so the bubble sits ABOVE
// them (bottom-20 mobile / bottom-28 desktop) instead of colliding.

import React, { useEffect, useRef, useState } from 'react';
import { MessageCircle, X, Phone, Send, Clock } from 'lucide-react';
import {
  COMPANY,
  PICKER_CATEGORIES,
  COMMERCIAL_PROJECT_TYPES,
  CHAT_PHONE_DISPLAY,
  CHAT_PHONE_RAW,
  CHAT_EMAIL,
  HOURS_LINE,
  getHoursStatus,
  assessCoverage,
  answerLocally,
  trackChatEvent,
  condenseTranscript,
  normalizePhone,
  extractFreeformContact,
} from '../data/chatKnowledge';
import { FORMSPREE_ENDPOINT } from '../data/quote';

const AI_TURNS_MAX = 10;

const TIMELINE_CHOICES = ['This week', 'In the next 2 weeks', 'This month', 'Flexible'];
const SMS_CHOICES = ['Yes, text me', 'No — call or email only'];

// Guided qualification steps. `kind: 'choice'` renders quick-reply chips;
// `kind: 'text'` takes free-form input. `optional` steps can be skipped.
const QUALIFY_STEPS = [
  {
    key: 'service',
    kind: 'choice',
    prompt: 'What do you need help with?',
    options: PICKER_CATEGORIES.map((c) => ({
      label: c.note ? `${c.label} — ${c.note}` : c.label,
      value: c.id,
    })),
  },
  { key: 'city', kind: 'text', prompt: 'What city or ZIP is the property in? (e.g. Round Rock, or 78753)' },
  { key: 'name', kind: 'text', prompt: 'What is your name?' },
  { key: 'phone', kind: 'text', prompt: 'What is the best phone number to reach you?' },
  { key: 'email', kind: 'text', prompt: 'And an email? (Optional — tap Skip if you prefer not to.)', optional: true },
  { key: 'description', kind: 'text', prompt: 'Tell me a bit about the job — what needs doing?' },
  { key: 'timeline', kind: 'choice', prompt: 'When would you like it done?', options: TIMELINE_CHOICES.map((t) => ({ label: t, value: t })) },
  { key: 'sms', kind: 'choice', prompt: 'Is it OK for us to text you about this request?', options: SMS_CHOICES.map((t) => ({ label: t, value: t })) },
];

const COMMERCIAL_STEPS = [
  { key: 'company', kind: 'text', prompt: 'What company or property group is this for?' },
  {
    key: 'projectType',
    kind: 'choice',
    prompt: 'What kind of project is it?',
    options: COMMERCIAL_PROJECT_TYPES.map((t) => ({ label: t, value: t })),
  },
  { key: 'units', kind: 'text', prompt: 'How many units or properties are involved? (A number, or "not sure yet".)' },
  { key: 'city', kind: 'text', prompt: 'What city or ZIP is the project in?' },
  { key: 'name', kind: 'text', prompt: 'What is your name?' },
  { key: 'phone', kind: 'text', prompt: 'What is the best phone number to reach you?' },
  { key: 'email', kind: 'text', prompt: 'And an email? (Optional — tap Skip if you prefer not to.)', optional: true },
  { key: 'description', kind: 'text', prompt: 'Tell me a bit about the project — scope, windows, buildings, anything that helps.' },
  { key: 'timeline', kind: 'choice', prompt: 'When does the work need to happen?', options: TIMELINE_CHOICES.map((t) => ({ label: t, value: t })) },
  { key: 'sms', kind: 'choice', prompt: 'Is it OK for us to text you about this request?', options: SMS_CHOICES.map((t) => ({ label: t, value: t })) },
];

let nextId = 1;
const makeMsg = (role, text, extra = {}) => ({ id: nextId++, role, text, ...extra });

// Renders [label](/path) links inside assistant messages. Only same-site
// paths we generate are ever passed through here.
function renderTextWithLinks(text) {
  const parts = String(text || '').split(/(\[[^\]]+\]\(\/[^)\s]+\))/g);
  return parts.map((part, i) => {
    const m = part.match(/^\[([^\]]+)\]\((\/[^)\s]+)\)$/);
    if (m) {
      return (
        <a key={i} href={m[2]} className="text-green-300 underline underline-offset-2 hover:text-green-200">
          {m[1]}
        </a>
      );
    }
    return <span key={i}>{part}</span>;
  });
}

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [flow, setFlow] = useState(null); // { type: 'qualify'|'commercial', step: number, data: {} }
  const [pendingContact, setPendingContact] = useState(null); // { name, phone, originalText } — free-form details awaiting a Yes/No to send
  const [sending, setSending] = useState(false);
  const [aiTurns, setAiTurns] = useState(0);
  const [hours] = useState(() => getHoursStatus());
  const [logoOk, setLogoOk] = useState(true);

  const panelRef = useRef(null);
  const inputRef = useRef(null);
  const bubbleRef = useRef(null);
  const prevFocusRef = useRef(null);
  const greetedRef = useRef(false);
  const messagesEndRef = useRef(null);

  const push = (msg) => setMessages((prev) => [...prev, msg]);

  const greet = () => {
    const line = hours.open
      ? `Hi, this is Maintain It Bandits! We're open now, until 5 PM. I'm an automated assistant — a real person from the team follows up on every request.`
      : `Hi, this is Maintain It Bandits! We're closed right now — our hours are ${HOURS_LINE}. I'm an automated assistant — leave your details here and a real person will follow up during business hours.`;
    push(
      makeMsg('assistant', `${line} I can help you get a free estimate or answer a question about our work.`, {
        choices: [
          { label: 'Get a free estimate', value: '__estimate' },
          { label: 'Ask a question', value: '__question' },
          { label: 'Builder / property manager', value: '__commercial' },
        ],
      })
    );
  };

  const toggleOpen = () => {
    if (open) {
      setOpen(false);
      return;
    }
    trackChatEvent('chat_open');
    setOpen(true);
    if (!greetedRef.current) {
      greetedRef.current = true;
      greet();
    }
  };

  // Focus management: focus into the panel when it opens, Escape to close,
  // Tab trapped inside, focus back to the bubble when it closes.
  useEffect(() => {
    if (!open) return;
    prevFocusRef.current = document.activeElement;
    inputRef.current?.focus();
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setOpen(false);
        return;
      }
      if (e.key !== 'Tab' || !panelRef.current) return;
      const focusable = panelRef.current.querySelectorAll(
        'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])'
      );
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      if (prevFocusRef.current && typeof prevFocusRef.current.focus === 'function') {
        prevFocusRef.current.focus();
      }
    };
  }, [open ]);

  // Keep the newest message in view.
  useEffect(() => {
    // Guarded: scrollIntoView is a no-op in jsdom/prerender environments.
    messagesEndRef.current?.scrollIntoView?.({ behavior: 'smooth', block: 'nearest' });
  }, [messages, open]);

  // ---- guided flows -------------------------------------------------------

  const stepsFor = (type) => (type === 'commercial' ? COMMERCIAL_STEPS : QUALIFY_STEPS);

  const startFlow = (type) => {
    const steps = stepsFor(type);
    setFlow({ type, step: 0, data: {} });
    trackChatEvent('chat_lead_started', { lead_type: type });
    push(makeMsg('assistant', steps[0].prompt, stepChoices(steps[0])));
  };

  const stepChoices = (step) => {
    if (step.kind !== 'choice') return {};
    return {
      choices: step.options.map((o) => ({
        label: o.label,
        value: o.value,
        flowStep: true,
      })),
    };
  };

  const categoryLabel = (id) => {
    const c = PICKER_CATEGORIES.find((x) => x.id === id);
    if (!c) return id;
    return c.note ? `${c.label} (${c.note})` : c.label;
  };

  const flowLabelFor = (step, value) => {
    if (step.key === 'service') return categoryLabel(value);
    return value;
  };

  const validateStep = (step, value) => {
    const v = String(value || '').trim();
    if (!v && !step.optional) return 'Could you fill that in? I need it to pass your request to the team.';
    if (step.key === 'name' && v.length < 2) return 'Could you share your first name? Even just a first name is fine.';
    if (step.key === 'phone' && !normalizePhone(v)) return "That number doesn't look complete — could you double-check it? A mobile number works best.";
    if (step.key === 'email' && v && !/^\S+@\S+\.\S+$/.test(v)) return "That email doesn't look quite right — could you check it, or tap Skip?";
    return null;
  };

  const advanceFlow = (rawValue) => {
    if (!flow) return;
    const steps = stepsFor(flow.type);
    const step = steps[flow.step];
    const value = String(rawValue || '').trim();
    const err = validateStep(step, value);
    if (err) {
      push(makeMsg('assistant', err, stepChoices(step)));
      return;
    }
    const data = { ...flow.data, [step.key]: value };
    // Honest coverage note at the city step — then keep going either way.
    if (step.key === 'city') {
      const coverage = assessCoverage(value);
      if (!coverage.inArea) {
        push(
          makeMsg(
            'assistant',
            `Just so you know, ${value} is a little outside our usual 50-mile area around Austin — but we'll still take your details and confirm.`
          )
        );
      }
    }
    const nextStep = flow.step + 1;
    if (nextStep >= steps.length) {
      setFlow({ ...flow, step: nextStep, data });
      showConfirm(flow.type, data);
      return;
    }
    setFlow({ ...flow, step: nextStep, data });
    push(makeMsg('assistant', steps[nextStep].prompt, stepChoices(steps[nextStep])));
  };

  const summarize = (type, data) => {
    const serviceLabel =
      type === 'commercial'
        ? `Builder / commercial — ${data.projectType || ''}`
        : categoryLabel(data.service);
    const lines = [
      `Service: ${serviceLabel}`,
      data.company ? `Company: ${data.company}` : null,
      data.projectType ? `Project type: ${data.projectType}` : null,
      data.units ? `Units / properties: ${data.units}` : null,
      `City / ZIP: ${data.city || ''}`,
      `Name: ${data.name || ''}`,
      `Phone: ${data.phone || ''}`,
      data.email ? `Email: ${data.email}` : null,
      `Job: ${data.description || ''}`,
      `Timeline: ${data.timeline || ''}`,
      `Text follow-up: ${data.sms === 'Yes, text me' ? 'Yes' : 'No — call or email only'}`,
    ].filter(Boolean);
    return { serviceLabel, lines };
  };

  const showConfirm = (type, data) => {
    const { lines } = summarize(type, data);
    push(
      makeMsg(
        'assistant',
        `Here's what I'll send to the team — check it over:\n${lines.join('\n')}\n\nIf you have photos, you can text them to ${CHAT_PHONE_DISPLAY} after sending — just mention your name.`,
        {
          kind: 'confirm',
          choices: [
            { label: 'Send my request', value: '__submit', action: 'submit' },
            { label: 'Start over', value: '__reset', action: 'reset' },
          ],
        }
      )
    );
  };

  const submitLead = async () => {
    if (!flow || sending) return;
    const { type, data } = flow;
    const { serviceLabel } = summarize(type, data);
    const coverage = assessCoverage(data.city || '');
    setSending(true);
    const payload = {
      name: data.name,
      phone: data.phone,
      email: data.email || '',
      service: serviceLabel,
      service_needed: serviceLabel,
      city: coverage.city || data.city,
      zip: coverage.zip || '',
      message: data.description,
      timeline: data.timeline,
      sms_permission: data.sms === 'Yes, text me' ? 'Yes' : 'No',
      source: type === 'commercial' ? 'website-chat-commercial' : 'website-chat',
      page_url: typeof window !== 'undefined' ? window.location.href : '',
      transcript: condenseTranscript(messages),
      _subject: `New Website Chat Lead — ${serviceLabel}${coverage.city ? ` in ${coverage.city}` : ''}`,
    };
    if (data.email) payload._replyto = data.email;
    if (type === 'commercial') {
      payload.company = data.company;
      payload.project_type = data.projectType;
      payload.units = data.units;
    }
    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error(`Formspree ${res.status}`);
      trackChatEvent('chat_lead_completed', { lead_type: type });
      setFlow(null);
      push(
        makeMsg(
          'assistant',
          `Thanks, ${data.name?.split(' ')[0] || 'there'} — your request is in. The team follows up ${hours.open ? 'usually within 24 hours' : 'during business hours (Mon–Fri 7–5, Sat–Sun 9–5)'}.\n\nNeed us sooner? Call or text ${CHAT_PHONE_DISPLAY}.`,
          { links: [{ label: `Call ${CHAT_PHONE_DISPLAY}`, href: `tel:${CHAT_PHONE_RAW}` }] }
        )
      );
    } catch (e) {
      push(
        makeMsg(
          'assistant',
          `Sorry — that didn't go through just now. Your details are safe here; please call or text us at ${CHAT_PHONE_DISPLAY} and we'll take it from there, or try sending again.`,
          { choices: [{ label: 'Try sending again', value: '__submit', action: 'submit' }] }
        )
      );
      // Keep the flow so "Try sending again" can retry with the same data.
      setFlow({ ...flow, step: stepsFor(type).length, data });
    } finally {
      setSending(false);
    }
  };

  // ---- free-form contact capture -------------------------------------------
  // BUG FIX (Mon Nov 30, 2026): a visitor who typed a name + phone as a
  // plain chat message ("Mike 9049049044") got an AI reply claiming "We've
  // got your number" while NOTHING was ever sent — the free-form path never
  // submitted anything. Now a message containing a phone number is
  // intercepted in handleText (below) and the visitor is offered a real
  // send; only a Yes here posts to Formspree, with the same payload shape
  // as the guided submitLead() above.

  const submitFreeformContact = async () => {
    if (!pendingContact || sending) return;
    const { name, phone, originalText } = pendingContact;
    const firstName = (name || '').split(' ')[0] || 'there';
    setSending(true);
    const payload = {
      name,
      phone,
      email: '',
      service: 'Callback request (from chat)',
      service_needed: 'Callback request (from chat)',
      city: '',
      zip: '',
      message: originalText,
      timeline: '',
      sms_permission: 'No',
      source: 'website-chat',
      page_url: typeof window !== 'undefined' ? window.location.href : '',
      transcript: condenseTranscript(messages),
      _subject: 'New Website Chat Lead — Callback request (from chat)',
    };
    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error(`Formspree ${res.status}`);
      trackChatEvent('chat_lead_completed', { lead_type: 'freeform' });
      setPendingContact(null);
      push(
        makeMsg(
          'assistant',
          `Thanks, ${firstName} — your request is in. The team follows up ${hours.open ? 'usually within 24 hours' : 'during business hours (Mon–Fri 7–5, Sat–Sun 9–5)'}.\n\nNeed us sooner? Call or text ${CHAT_PHONE_DISPLAY}.`,
          { links: [{ label: `Call ${CHAT_PHONE_DISPLAY}`, href: `tel:${CHAT_PHONE_RAW}` }] }
        )
      );
    } catch (e) {
      push(
        makeMsg(
          'assistant',
          `Sorry — that didn't go through just now. Your details are safe here; please call or text us at ${CHAT_PHONE_DISPLAY} and we'll take it from there, or try sending again.`,
          { choices: [{ label: 'Try sending again', value: '__submit', action: 'sendContact' }] }
        )
      );
      // Keep pendingContact so "Try sending again" retries with the same details.
    } finally {
      setSending(false);
    }
  };

  const declineFreeformContact = () => {
    const original = pendingContact?.originalText;
    setPendingContact(null);
    if (original) answerQuestion(original);
  };

  // ---- free-form questions -------------------------------------------------

  const askAI = async (history) => {
    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: history, page: typeof window !== 'undefined' ? window.location.href : '' }),
      });
      if (!res.ok) return null;
      const data = await res.json();
      if (data && data.fallback) return null;
      return data && typeof data.reply === 'string' && data.reply.trim() ? data.reply.trim() : null;
    } catch (e) {
      return null;
    }
  };

  const aiFallbackMessage = () =>
    makeMsg(
      'assistant',
      `I don't have a solid answer for that one, and I don't want to guess. If you leave your name and number, Mike or Kat will follow up with a real answer.`,
      { choices: [{ label: 'Leave my details', value: '__estimate' }] }
    );

  const answerQuestion = async (text) => {
    trackChatEvent('chat_question_asked');
    const local = answerLocally(text);
    if (local) {
      push(makeMsg('assistant', local.text, local.links ? { links: local.links } : {}));
      return;
    }
    if (aiTurns >= AI_TURNS_MAX) {
      push(aiFallbackMessage());
      return;
    }
    push(makeMsg('assistant', 'Let me check that…', { typing: true }));
    const history = [...messages, { role: 'user', text }]
      .filter((m) => m.text && !m.typing)
      .slice(-10)
      .map((m) => ({ role: m.role, content: m.text }));
    const reply = await askAI(history);
    setMessages((prev) => prev.filter((m) => !m.typing));
    if (reply) {
      setAiTurns((n) => n + 1);
      push(makeMsg('assistant', reply));
    } else {
      push(aiFallbackMessage());
    }
  };

  // ---- input handling ------------------------------------------------------

  const handleText = (text) => {
    const value = String(text || '').trim();
    if (!value) return;
    push(makeMsg('user', value));
    if (flow) {
      if (/^(cancel|stop|never mind|nevermind)$/i.test(value)) {
        setFlow(null);
        push(
          makeMsg('assistant', 'No problem — cancelled. What would you like to do instead?', {
            choices: [
              { label: 'Get a free estimate', value: '__estimate' },
              { label: 'Ask a question', value: '__question' },
            ],
          })
        );
        return;
      }
      advanceFlow(value);
      return;
    }
    // Awaiting a Yes/No on sending free-form contact details (see below):
    // a typed yes/no counts the same as tapping the chip.
    if (pendingContact) {
      if (/^(yes|yeah|yep|yup|sure|ok|okay|please do|send it|go ahead)$/i.test(value)) {
        submitFreeformContact();
        return;
      }
      if (/^(no|nope|not now|don't|do not|never mind|nevermind)$/i.test(value)) {
        declineFreeformContact();
        return;
      }
    }
    // No active guided flow: a message containing a phone number is a
    // contact handoff, not a question. Offer to send it to the team for
    // real — never let the AI answer it as a plain question, or it will
    // invent a confirmation that nothing was sent.
    const contact = extractFreeformContact(value);
    if (contact) {
      setPendingContact(contact);
      push(
        makeMsg('assistant', 'Got it — I can send that number to the team so they can reach out. Want me to send it now?', {
          choices: [
            { label: 'Yes, send it', value: '__send_contact', action: 'sendContact' },
            { label: 'No, just my question', value: '__no_contact', action: 'declineContact' },
          ],
        })
      );
      return;
    }
    answerQuestion(value);
  };

  const handleChoice = (choice) => {
    if (choice.action === 'submit') {
      submitLead();
      return;
    }
    if (choice.action === 'sendContact') {
      submitFreeformContact();
      return;
    }
    if (choice.action === 'declineContact') {
      declineFreeformContact();
      return;
    }
    if (choice.action === 'reset') {
      setFlow(null);
      push(
        makeMsg('assistant', 'Starting fresh — what do you need help with?', {
          choices: [
            { label: 'Get a free estimate', value: '__estimate' },
            { label: 'Ask a question', value: '__question' },
            { label: 'Builder / property manager', value: '__commercial' },
          ],
        })
      );
      return;
    }
    if (choice.value === '__estimate') {
      push(makeMsg('user', 'Get a free estimate'));
      startFlow('qualify');
      return;
    }
    if (choice.value === '__commercial') {
      push(makeMsg('user', 'Builder / property manager'));
      startFlow('commercial');
      return;
    }
    if (choice.value === '__question') {
      push(makeMsg('user', 'I have a question'));
      push(makeMsg('assistant', 'Go ahead — ask me anything about our services, areas, or hours.'));
      return;
    }
    if (choice.flowStep && flow) {
      const step = stepsFor(flow.type)[flow.step];
      push(makeMsg('user', flowLabelFor(step, choice.value)));
      advanceFlow(choice.value);
      return;
    }
  };

  const onSubmitInput = (e) => {
    e.preventDefault();
    const value = input;
    setInput('');
    handleText(value);
  };

  const currentStep = flow ? stepsFor(flow.type)[flow.step] : null;
  const showSkip = Boolean(flow && currentStep && currentStep.optional);

  // ---- render ---------------------------------------------------------------

  return (
    <>
      {/* Floating bubble — sits above the sticky call button / mobile bar. */}
      <button
        ref={bubbleRef}
        type="button"
        onClick={toggleOpen}
        aria-label={open ? 'Close chat with Maintain It Bandits' : 'Chat with Maintain It Bandits'}
        aria-expanded={open}
        className="fixed bottom-20 right-4 md:bottom-28 md:right-6 z-50 h-14 w-14 rounded-full grid place-items-center shadow-2xl shadow-green-500/30 transition-transform hover:scale-105 motion-reduce:transform-none focus:outline-none focus-visible:ring-2 focus-visible:ring-green-400 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
        style={{ background: 'linear-gradient(180deg, #22c55e, #16a34a)' }}
      >
        {open ? (
          <X size={24} className="text-[#052e10]" />
        ) : (
          <>
            <MessageCircle size={24} className="text-[#052e10]" aria-hidden="true" />
            {logoOk && (
              <img
                src="/logo-168.webp"
                alt=""
                width="28"
                height="28"
                className="absolute inset-0 m-auto h-7 w-7 rounded-full object-cover"
                onError={() => setLogoOk(false)}
              />
            )}
          </>
        )}
      </button>

      {open && (
        <section
          ref={panelRef}
          role="dialog"
          aria-label="Chat with Maintain It Bandits"
          className="fixed z-50 bottom-[152px] right-4 left-4 sm:left-auto sm:right-6 sm:bottom-[184px] sm:w-[380px] max-h-[68vh] flex flex-col rounded-2xl border border-green-500/30 bg-[#0f0f0f] text-neutral-100 shadow-2xl shadow-black/60 overflow-hidden animate-in fade-in slide-in-from-bottom-2 duration-200 motion-reduce:animate-none"
        >
          {/* Header */}
          <div className="flex items-center gap-3 px-4 py-3 border-b border-[#2a2a2a] bg-[#161616]">
            <img src="/logo-168.webp" alt="Maintain It Bandits LLC logo" width="36" height="36" className="h-9 w-9 rounded-full object-cover border border-green-500/40" />
            <div className="min-w-0 flex-1">
              <p className="font-semibold text-sm leading-tight">Maintain It Bandits</p>
              <p className="text-xs text-neutral-400 leading-tight flex items-center gap-1">
                <Clock size={11} aria-hidden="true" />
                {hours.open ? 'Open now · replies within 24 hours' : 'Closed now · we reply during business hours'}
              </p>
            </div>
            <a
              href={`tel:${CHAT_PHONE_RAW}`}
              onClick={() => trackChatEvent('chat_call_click')}
              aria-label={`Call ${CHAT_PHONE_DISPLAY}`}
              className="h-9 w-9 rounded-full grid place-items-center text-green-400 hover:bg-green-500/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-green-400"
            >
              <Phone size={18} />
            </a>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close chat"
              className="h-9 w-9 rounded-full grid place-items-center text-neutral-400 hover:text-white hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-green-400"
            >
              <X size={18} />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto px-4 py-3 space-y-3" aria-live="polite">
            {messages.map((m) => (
              <div key={m.id} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div
                  className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed whitespace-pre-line ${
                    m.role === 'user' ? 'bg-green-600 text-white rounded-br-md' : 'bg-[#1c1c1c] border border-[#2a2a2a] text-neutral-100 rounded-bl-md'
                  }`}
                >
                  {m.role === 'assistant' ? renderTextWithLinks(m.text) : m.text}
                  {m.links && (
                    <span className="block mt-2 space-x-3">
                      {m.links.map((l) => (
                        <a key={l.href} href={l.href} className="text-green-300 underline underline-offset-2 hover:text-green-200 text-xs font-medium">
                          {l.label} →
                        </a>
                      ))}
                    </span>
                  )}
                  {m.choices && (
                    <span className="flex flex-wrap gap-2 mt-2.5">
                      {m.choices.map((c) => (
                        <button
                          key={c.label}
                          type="button"
                          onClick={() => handleChoice(c)}
                          disabled={sending}
                          className="rounded-full border border-green-500/50 bg-green-500/10 px-3 py-1.5 text-xs font-medium text-green-200 hover:bg-green-500/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-green-400 disabled:opacity-50"
                        >
                          {c.label}
                        </button>
                      ))}
                    </span>
                  )}
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <form onSubmit={onSubmitInput} className="border-t border-[#2a2a2a] bg-[#161616] px-3 py-2.5">
            <div className="flex items-center gap-2">
              <label htmlFor="chat-widget-input" className="sr-only">
                Type your message
              </label>
              <input
                ref={inputRef}
                id="chat-widget-input"
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={flow ? 'Type your answer…' : 'Ask a question or get an estimate…'}
                autoComplete="off"
                className="min-w-0 flex-1 rounded-full border border-[#2a2a2a] bg-[#0f0f0f] px-4 py-2.5 text-sm text-neutral-100 placeholder:text-neutral-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-green-400"
              />
              {showSkip && (
                <button
                  type="button"
                  onClick={() => {
                    push(makeMsg('user', 'Skip'));
                    advanceFlow('');
                  }}
                  className="shrink-0 rounded-full px-3 py-2 text-xs font-medium text-neutral-300 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-green-400"
                >
                  Skip
                </button>
              )}
              <button
                type="submit"
                aria-label="Send message"
                disabled={sending || !input.trim()}
                className="shrink-0 h-10 w-10 rounded-full grid place-items-center text-[#052e10] disabled:opacity-40 focus:outline-none focus-visible:ring-2 focus-visible:ring-green-400 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
                style={{ background: 'linear-gradient(180deg, #22c55e, #16a34a)' }}
              >
                <Send size={17} />
              </button>
            </div>
            <p className="mt-2 px-1 text-[11px] leading-snug text-neutral-500">
              {flow
                ? 'Your details go straight to the team. Type “cancel” to stop.'
                : `Automated assistant · ${COMPANY.name} · ${CHAT_PHONE_DISPLAY} · ${CHAT_EMAIL}`}
            </p>
          </form>
        </section>
      )}
    </>
  );
}
