// Tests for the chat widget. Run with:
//   CI=true npx craco test --watchAll=false src/components/ChatWidget.test.jsx
//
// These tests use react-dom/test-utils directly (no @testing-library in
// this repo). They NEVER hit the live Formspree endpoint or the live Groq
// API — fetch is fully mocked. The Formspree payload assertions are the
// contract Muse relies on to create the CRM lead from the email.

import React from 'react';
import { createRoot } from 'react-dom/client';
import { act, Simulate } from 'react-dom/test-utils';
import ChatWidget from './ChatWidget';
import { FORMSPREE_ENDPOINT } from '../data/quote';

const flush = async (times = 3) => {
  for (let i = 0; i < times; i++) {
    await act(async () => {
      await new Promise((resolve) => setTimeout(resolve, 0));
    });
  }
};

function setup() {
  const container = document.createElement('div');
  document.body.appendChild(container);
  const root = createRoot(container);
  act(() => {
    root.render(<ChatWidget />);
  });
  return { container, root };
}

function teardown({ container, root }) {
  act(() => root.unmount());
  container.remove();
}

function bubble(container) {
  return container.querySelector('button[aria-label^="Chat with"]');
}

function openChat(container) {
  act(() => {
    Simulate.click(bubble(container));
  });
}

function clickChoice(container, label) {
  const btn = Array.from(container.querySelectorAll('button')).find(
    (b) => b.textContent.trim() === label
  );
  expect(btn).toBeTruthy();
  act(() => {
    Simulate.click(btn);
  });
}

function typeAndSend(container, text) {
  const input = container.querySelector('#chat-widget-input');
  expect(input).toBeTruthy();
  act(() => {
    Simulate.change(input, { target: { value: text } });
  });
  const form = container.querySelector('form');
  act(() => {
    Simulate.submit(form);
  });
}

function panelText(container) {
  return container.querySelector('[role="dialog"]')?.textContent || '';
}

describe('ChatWidget', () => {
  let fetchMock;
  let gtagMock;

  beforeEach(() => {
    fetchMock = jest.fn();
    global.fetch = fetchMock;
    gtagMock = jest.fn();
    window.gtag = gtagMock;
  });

  afterEach(() => {
    delete window.gtag;
    jest.restoreAllMocks();
  });

  test('bubble renders, opens, greets, and fires chat_open', async () => {
    const t = setup();
    expect(bubble(t.container)).toBeTruthy();
    expect(t.container.querySelector('[role="dialog"]')).toBeFalsy();
    openChat(t.container);
    await flush();
    expect(t.container.querySelector('[role="dialog"]')).toBeTruthy();
    expect(panelText(t.container)).toMatch(/Maintain It Bandits/);
    expect(panelText(t.container)).toMatch(/Get a free estimate/);
    expect(gtagMock).toHaveBeenCalledWith('event', 'chat_open', expect.anything());
    teardown(t);
  });

  test('Escape closes the panel', async () => {
    const t = setup();
    openChat(t.container);
    await flush();
    act(() => {
      document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    });
    await flush();
    expect(t.container.querySelector('[role="dialog"]')).toBeFalsy();
    teardown(t);
  });

  test('guided qualification completes and submits the Formspree payload', async () => {
    fetchMock.mockResolvedValue({ ok: true, json: async () => ({}) });
    const t = setup();
    openChat(t.container);
    await flush();

    clickChoice(t.container, 'Get a free estimate');
    await flush();
    expect(panelText(t.container)).toMatch(/What do you need help with/);

    clickChoice(t.container, 'Lawn care and landscaping');
    await flush();
    typeAndSend(t.container, 'Round Rock');
    await flush();
    typeAndSend(t.container, 'Test Person');
    await flush();
    typeAndSend(t.container, '512-555-0100');
    await flush();
    // Email is optional — skip it.
    clickChoice(t.container, 'Skip');
    await flush();
    typeAndSend(t.container, 'Mow my front and back yard, bi-weekly');
    await flush();
    clickChoice(t.container, 'This week');
    await flush();
    clickChoice(t.container, 'Yes, text me');
    await flush();

    expect(panelText(t.container)).toMatch(/Here's what I'll send to the team/);
    expect(panelText(t.container)).toMatch(/Lawn care and landscaping/);
    expect(panelText(t.container)).toMatch(/Round Rock/);

    clickChoice(t.container, 'Send my request');
    await flush();

    expect(fetchMock).toHaveBeenCalledTimes(1);
    const [url, opts] = fetchMock.mock.calls[0];
    expect(url).toBe(FORMSPREE_ENDPOINT);
    expect(opts.method).toBe('POST');
    const payload = JSON.parse(opts.body);
    expect(payload.name).toBe('Test Person');
    expect(payload.phone).toBe('512-555-0100');
    expect(payload.service_needed).toMatch(/Lawn care and landscaping/);
    expect(payload.city).toMatch(/Round Rock/);
    expect(payload.message).toMatch(/Mow my front and back yard/);
    expect(payload.timeline).toBe('This week');
    expect(payload.sms_permission).toBe('Yes');
    expect(payload.source).toBe('website-chat');
    expect(payload.page_url).toBeTruthy();
    expect(typeof payload.transcript).toBe('string');
    expect(payload.transcript.length).toBeLessThanOrEqual(2000);
    expect(payload._subject).toMatch(/New Website Chat Lead/);
    expect(gtagMock).toHaveBeenCalledWith('event', 'chat_lead_completed', expect.anything());
    expect(panelText(t.container)).toMatch(/your request is in/);
    teardown(t);
  });

  test('commercial path submits with source=website-chat-commercial', async () => {
    fetchMock.mockResolvedValue({ ok: true, json: async () => ({}) });
    const t = setup();
    openChat(t.container);
    await flush();

    clickChoice(t.container, 'Builder / property manager');
    await flush();
    typeAndSend(t.container, 'Acme Apartments LLC');
    await flush();
    clickChoice(t.container, 'New construction — blinds installation');
    await flush();
    typeAndSend(t.container, '120');
    await flush();
    typeAndSend(t.container, 'Leander');
    await flush();
    typeAndSend(t.container, 'Dana Builder');
    await flush();
    typeAndSend(t.container, '512-555-0199');
    await flush();
    clickChoice(t.container, 'Skip');
    await flush();
    typeAndSend(t.container, 'Blinds for 120 units, new build');
    await flush();
    clickChoice(t.container, 'This month');
    await flush();
    clickChoice(t.container, 'No — call or email only');
    await flush();
    clickChoice(t.container, 'Send my request');
    await flush();

    expect(fetchMock).toHaveBeenCalledTimes(1);
    const payload = JSON.parse(fetchMock.mock.calls[0][1].body);
    expect(payload.source).toBe('website-chat-commercial');
    expect(payload.company).toBe('Acme Apartments LLC');
    expect(payload.project_type).toBe('New construction — blinds installation');
    expect(payload.units).toBe('120');
    expect(payload.service_needed).toMatch(/Builder \/ commercial/);
    expect(payload.sms_permission).toBe('No');
    teardown(t);
  });

  test('local knowledge answers hours without calling /api/chat', async () => {
    const t = setup();
    openChat(t.container);
    await flush();
    typeAndSend(t.container, 'What are your hours?');
    await flush();
    // The local hours answer (not the greeting) says "You can reach us at…".
    expect(panelText(t.container)).toMatch(/You can reach us at \(512\) 518-1558/);
    expect(fetchMock).not.toHaveBeenCalled();
    teardown(t);
  });

  test('AI fallback: unknown question with no key degrades to guided mode', async () => {
    fetchMock.mockResolvedValue({ ok: true, json: async () => ({ fallback: true, reason: 'ai_unavailable' }) });
    const t = setup();
    openChat(t.container);
    await flush();
    typeAndSend(t.container, 'Do you install rain gutters on Tuesdays?');
    await flush(5);
    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(fetchMock.mock.calls[0][0]).toBe('/api/chat');
    expect(panelText(t.container)).toMatch(/don't have a solid answer/);
    expect(panelText(t.container)).toMatch(/Leave my details/);
    teardown(t);
  });

  test('out-of-area city gets the honest note but the flow continues', async () => {
    fetchMock.mockResolvedValue({ ok: true, json: async () => ({}) });
    const t = setup();
    openChat(t.container);
    await flush();
    clickChoice(t.container, 'Get a free estimate');
    await flush();
    clickChoice(t.container, 'Pressure washing');
    await flush();
    typeAndSend(t.container, 'Houston');
    await flush();
    expect(panelText(t.container)).toMatch(/outside our usual 50-mile area/);
    expect(panelText(t.container)).toMatch(/What is your name/);
    teardown(t);
  });

  test('invalid phone is rejected and the step repeats', async () => {
    const t = setup();
    openChat(t.container);
    await flush();
    clickChoice(t.container, 'Get a free estimate');
    await flush();
    clickChoice(t.container, 'Blinds installation — Installation only');
    await flush();
    typeAndSend(t.container, 'Austin');
    await flush();
    typeAndSend(t.container, 'Sam');
    await flush();
    typeAndSend(t.container, 'abc');
    await flush();
    expect(panelText(t.container)).toMatch(/doesn't look complete/);
    expect(fetchMock).not.toHaveBeenCalled();
    teardown(t);
  });

  test('free-form message with a phone offers to send it, and never calls the AI', async () => {
    const t = setup();
    openChat(t.container);
    await flush();
    typeAndSend(t.container, 'Mike 9049049044');
    await flush();
    expect(panelText(t.container)).toMatch(/I can send that number to the team/);
    expect(panelText(t.container)).toMatch(/Want me to send it now/);
    expect(panelText(t.container)).toMatch(/Yes, send it/);
    expect(panelText(t.container)).toMatch(/No, just my question/);
    // Nothing has been sent anywhere yet — no AI call, no Formspree call.
    expect(fetchMock).not.toHaveBeenCalled();
    teardown(t);
  });

  test('confirming the free-form offer submits to Formspree with the transcript', async () => {
    fetchMock.mockResolvedValue({ ok: true, json: async () => ({}) });
    const t = setup();
    openChat(t.container);
    await flush();
    typeAndSend(t.container, 'Mike 9049049044');
    await flush();
    clickChoice(t.container, 'Yes, send it');
    await flush();

    expect(fetchMock).toHaveBeenCalledTimes(1);
    const [url, opts] = fetchMock.mock.calls[0];
    expect(url).toBe(FORMSPREE_ENDPOINT);
    expect(opts.method).toBe('POST');
    const payload = JSON.parse(opts.body);
    expect(payload.name).toBe('Mike');
    expect(payload.phone).toBe('9049049044');
    expect(payload.email).toBe('');
    expect(payload.service).toBe('Callback request (from chat)');
    expect(payload.service_needed).toBe('Callback request (from chat)');
    expect(payload.city).toBe('');
    expect(payload.message).toBe('Mike 9049049044');
    expect(payload.timeline).toBe('');
    expect(payload.sms_permission).toBe('No');
    expect(payload.source).toBe('website-chat');
    expect(payload.page_url).toBeTruthy();
    expect(payload.transcript).toMatch(/Mike 9049049044/);
    expect(payload.transcript.length).toBeLessThanOrEqual(2000);
    expect(payload._subject).toBe('New Website Chat Lead — Callback request (from chat)');
    expect(gtagMock).toHaveBeenCalledWith('event', 'chat_lead_completed', expect.objectContaining({ lead_type: 'freeform' }));
    expect(panelText(t.container)).toMatch(/your request is in/);
    teardown(t);
  });

  test('declining the free-form offer falls through to the AI path', async () => {
    fetchMock.mockResolvedValue({
      ok: true,
      json: async () => ({ reply: 'Happy to help — what do you need done?' }),
    });
    const t = setup();
    openChat(t.container);
    await flush();
    typeAndSend(t.container, 'Mike 9049049044');
    await flush();
    expect(panelText(t.container)).toMatch(/Want me to send it now/);
    clickChoice(t.container, 'No, just my question');
    await flush(5);
    // Only the AI was called — nothing went to Formspree.
    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(fetchMock.mock.calls[0][0]).toBe('/api/chat');
    expect(panelText(t.container)).toMatch(/Happy to help/);
    expect(panelText(t.container)).not.toMatch(/your request is in/);
    teardown(t);
  });

  test('free-form submit failure shows a retry and the retry sends the same details', async () => {
    fetchMock
      .mockRejectedValueOnce(new Error('network down'))
      .mockResolvedValue({ ok: true, json: async () => ({}) });
    const t = setup();
    openChat(t.container);
    await flush();
    typeAndSend(t.container, 'Mike 9049049044');
    await flush();
    clickChoice(t.container, 'Yes, send it');
    await flush();
    expect(panelText(t.container)).toMatch(/didn't go through/);
    expect(panelText(t.container)).toMatch(/Try sending again/);
    clickChoice(t.container, 'Try sending again');
    await flush();
    expect(fetchMock).toHaveBeenCalledTimes(2);
    expect(fetchMock.mock.calls[1][0]).toBe(FORMSPREE_ENDPOINT);
    const payload = JSON.parse(fetchMock.mock.calls[1][1].body);
    expect(payload.name).toBe('Mike');
    expect(payload.phone).toBe('9049049044');
    expect(payload.service_needed).toBe('Callback request (from chat)');
    expect(panelText(t.container)).toMatch(/your request is in/);
    teardown(t);
  });

  test('free-form message without a phone goes to the AI path unchanged', async () => {
    fetchMock.mockResolvedValue({
      ok: true,
      json: async () => ({ reply: 'We can take a look at that gate latch.' }),
    });
    const t = setup();
    openChat(t.container);
    await flush();
    typeAndSend(t.container, 'Can you fix my fence gate latch?');
    await flush(5);
    expect(panelText(t.container)).not.toMatch(/send that number to the team/);
    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(fetchMock.mock.calls[0][0]).toBe('/api/chat');
    expect(panelText(t.container)).toMatch(/gate latch/);
    teardown(t);
  });

  test('a ZIP+4 is not mistaken for a phone number', async () => {
    const t = setup();
    openChat(t.container);
    await flush();
    typeAndSend(t.container, 'My zip is 78753-1234, do you serve there?');
    await flush();
    expect(panelText(t.container)).not.toMatch(/send that number to the team/);
    expect(fetchMock).not.toHaveBeenCalled();
    teardown(t);
  });

  // The AI offers to take details right here in chat; saying yes must run
  // the in-chat capture — never bounce the visitor back to the AI, which
  // used to refuse ("I'm not able to capture contact info here").
  const OFFER_REPLY = "You can call or text us at (512) 518-1558. I'm an automated assistant, but a real person follows up on every request. If you'd like, I can take your details right now.";

  async function reachOffer(t) {
    typeAndSend(t.container, 'Do you install rain gutters on Tuesdays?');
    await flush(5);
    expect(panelText(t.container)).toMatch(/I can take your details right now/);
    expect(fetchMock.mock.calls[0][0]).toBe('/api/chat');
  }

  test('AI offer + "Yes please" runs the in-chat capture and submits to Formspree', async () => {
    fetchMock
      .mockResolvedValueOnce({ ok: true, json: async () => ({ reply: OFFER_REPLY }) })
      .mockResolvedValue({ ok: true, json: async () => ({}) });
    const t = setup();
    openChat(t.container);
    await flush();
    await reachOffer(t);

    typeAndSend(t.container, 'Yes please');
    await flush();
    expect(panelText(t.container)).toMatch(/What's your name/);
    // No new call — the yes was intercepted, not sent to the AI.
    expect(fetchMock).toHaveBeenCalledTimes(1);

    typeAndSend(t.container, 'Jordan Lee');
    await flush();
    expect(panelText(t.container)).toMatch(/best number to reach you/);

    typeAndSend(t.container, '512-555-0142');
    await flush();
    expect(panelText(t.container)).toMatch(/Here's what I'll send to the team/);
    expect(panelText(t.container)).toMatch(/Jordan Lee/);
    expect(panelText(t.container)).toMatch(/5125550142/);
    expect(panelText(t.container)).toMatch(/Send my details/);

    clickChoice(t.container, 'Send my details');
    await flush();

    expect(fetchMock).toHaveBeenCalledTimes(2);
    const [url, opts] = fetchMock.mock.calls[1];
    expect(url).toBe(FORMSPREE_ENDPOINT);
    expect(opts.method).toBe('POST');
    const payload = JSON.parse(opts.body);
    expect(payload.name).toBe('Jordan Lee');
    expect(payload.phone).toBe('5125550142');
    expect(payload.email).toBe('');
    expect(payload.service).toBe('Chat lead — details left in chat');
    expect(payload.service_needed).toBe('Chat lead — details left in chat');
    expect(payload.city).toBe('');
    expect(payload.message).toBe('Yes please');
    expect(payload.timeline).toBe('');
    expect(payload.sms_permission).toBe('No');
    expect(payload.source).toBe('website-chat');
    expect(payload.page_url).toBeTruthy();
    expect(payload.transcript).toMatch(/Jordan Lee/);
    expect(payload.transcript.length).toBeLessThanOrEqual(2000);
    expect(payload._subject).toBe('New Website Chat Lead — Chat details');
    expect(gtagMock).toHaveBeenCalledWith('event', 'chat_lead_completed', expect.objectContaining({ lead_type: 'chat_capture' }));
    expect(panelText(t.container)).toMatch(/your request is in/);
    teardown(t);
  });

  test('declining the AI offer falls through to the AI path', async () => {
    fetchMock.mockResolvedValue({
      ok: true,
      json: async () => ({ reply: OFFER_REPLY }),
    });
    const t = setup();
    openChat(t.container);
    await flush();
    await reachOffer(t);

    typeAndSend(t.container, 'No thanks');
    await flush(5);
    // Both calls went to /api/chat — the decline itself was answered as a question.
    expect(fetchMock).toHaveBeenCalledTimes(2);
    expect(fetchMock.mock.calls[1][0]).toBe('/api/chat');
    expect(panelText(t.container)).not.toMatch(/your request is in/);
    teardown(t);
  });

  test('cancel during capture stops it and later messages go to the AI path', async () => {
    fetchMock
      .mockResolvedValueOnce({ ok: true, json: async () => ({ reply: OFFER_REPLY }) })
      .mockResolvedValue({ ok: true, json: async () => ({ reply: 'We can take a look at that gate latch.' }) });
    const t = setup();
    openChat(t.container);
    await flush();
    await reachOffer(t);

    typeAndSend(t.container, 'Yes please');
    await flush();
    expect(panelText(t.container)).toMatch(/What's your name/);
    typeAndSend(t.container, 'cancel');
    await flush();
    expect(panelText(t.container)).toMatch(/No problem/);
    expect(panelText(t.container)).not.toMatch(/best number to reach you/);

    typeAndSend(t.container, 'Can you fix my fence gate latch?');
    await flush(5);
    expect(fetchMock.mock.calls[fetchMock.mock.calls.length - 1][0]).toBe('/api/chat');
    expect(panelText(t.container)).toMatch(/gate latch/);
    expect(fetchMock.mock.calls.some((c) => c[0] === FORMSPREE_ENDPOINT)).toBe(false);
    teardown(t);
  });

  test('a phone typed in a sentence at the phone step is accepted', async () => {
    fetchMock
      .mockResolvedValueOnce({ ok: true, json: async () => ({ reply: OFFER_REPLY }) })
      .mockResolvedValue({ ok: true, json: async () => ({}) });
    const t = setup();
    openChat(t.container);
    await flush();
    await reachOffer(t);

    typeAndSend(t.container, 'Yes please');
    await flush();
    typeAndSend(t.container, 'Alex');
    await flush();
    expect(panelText(t.container)).toMatch(/best number to reach you/);
    typeAndSend(t.container, 'my number is 512-555-0177, call me after 5pm');
    await flush();
    expect(panelText(t.container)).toMatch(/Here's what I'll send to the team/);
    expect(panelText(t.container)).toMatch(/Alex/);
    expect(panelText(t.container)).toMatch(/5125550177/);
    clickChoice(t.container, 'Send my details');
    await flush();
    const payload = JSON.parse(fetchMock.mock.calls[1][1].body);
    expect(payload.phone).toBe('5125550177');
    expect(payload.name).toBe('Alex');
    teardown(t);
  });

  test('a non-affirmative message after the offer goes to the AI path', async () => {
    fetchMock.mockResolvedValue({
      ok: true,
      json: async () => ({ reply: OFFER_REPLY }),
    });
    const t = setup();
    openChat(t.container);
    await flush();
    await reachOffer(t);

    typeAndSend(t.container, 'Can you fix my fence gate latch?');
    await flush(5);
    // The follow-up went to the AI — the capture never started.
    expect(fetchMock).toHaveBeenCalledTimes(2);
    expect(fetchMock.mock.calls.every((c) => c[0] === '/api/chat')).toBe(true);
    expect(panelText(t.container)).toMatch(/gate latch/);
    teardown(t);
  });

  test('API system prompt makes the in-chat offer honestly and forbids false confirmations', () => {
    // The server prompt is the backstop: the AI must offer the in-chat
    // capture ("I can take them right here in chat") and never claim it
    // cannot capture details, nor claim details were already saved.
    const chatApi = require('../../api/chat');
    expect(chatApi.SYSTEM_PROMPT).toMatch(/I can take them right here in chat/);
    expect(chatApi.SYSTEM_PROMPT).toMatch(/NEVER say you cannot capture contact info here/);
    expect(chatApi.SYSTEM_PROMPT).toMatch(/NEVER claim a visitor's name, phone number, email or other details were saved, recorded, sent or received/);
    expect(chatApi.SYSTEM_PROMPT).not.toMatch(/You cannot save, record, send or receive any visitor details/);
  });
});
