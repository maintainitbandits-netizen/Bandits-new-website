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
});
