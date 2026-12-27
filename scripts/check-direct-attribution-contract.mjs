import { strict as assert } from 'node:assert';
import { readFile } from 'node:fs/promises';
import { runInNewContext } from 'node:vm';

const metrika = await readFile(new URL('../src/site/metrika.ts', import.meta.url), 'utf8');
const index = await readFile(new URL('../src/pages/index.astro', import.meta.url), 'utf8');

for (const key of [
  'utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term',
  'direct_campaign_id', 'direct_source_type', 'direct_region_id',
]) {
  if (!metrika.includes(`'${key}'`)) throw new Error(`tracking key is missing: ${key}`);
}

if (!metrika.includes('window.tgGetTrackingBundle')) {
  throw new Error('shared tracking bundle is not exposed');
}
if (!metrika.includes('tg_first_touch_v1') || !metrika.includes('entry_source_basis')) {
  throw new Error('durable first-touch attribution is missing');
}
if (!metrika.includes('isTelegramReferrer') || !metrika.includes("source = 'telegram'")) {
  throw new Error('Telegram referrer attribution classifier is missing');
}
if (!metrika.includes("channel = 'ai'") || !metrika.includes("return 'chatgpt'")) {
  throw new Error('AI assistant attribution classifier is missing');
}
if ((index.match(/campaign_params: tracking\.campaign_params/g) || []).length !== 2) {
  throw new Error('consultation and tripwire forms must both send campaign_params');
}
if ((index.match(/yclid: tracking\.yclid/g) || []).length !== 2) {
  throw new Error('consultation and tripwire forms must both send yclid');
}
if ((index.match(/metrika_client_id: tracking\.metrika_client_id/g) || []).length !== 2) {
  throw new Error('consultation and tripwire forms must both send Metrika ClientID');
}

const telegramInbound = await readFile(new URL('../src/pages/from/telegram.astro', import.meta.url), 'utf8');
for (const marker of ['utm_source=telegram', 'utm_medium=messenger', 'utm_campaign', 'window.location.replace']) {
  if (!telegramInbound.includes(marker)) throw new Error(`Telegram inbound marker is missing: ${marker}`);
}
if (!telegramInbound.includes('define:vars={{ basePath }}') || telegramInbound.includes('JSON.stringify(basePath)')) {
  throw new Error('Telegram inbound redirect must emit its Astro base path into the browser script');
}

if (process.argv.includes('--built')) {
  const homepage = await readFile(new URL('../dist/index.html', import.meta.url), 'utf8');
  const tracking = [...homepage.matchAll(/<script>([\s\S]*?)<\/script>/g)]
    .map((match) => match[1]).find((script) => script.includes('window.tgAttributedMessengerUrl'));
  assert.ok(tracking, 'the built homepage must include the messenger attribution script');

  const callbacks = [];
  const timers = [];
  const requests = [];
  const storage = () => ({ getItem: () => '', setItem: () => {} });
  const location = new URL('https://timurgromov.ru/');
  const window = {
    location, localStorage: storage(), sessionStorage: storage(), crypto: globalThis.crypto,
    setTimeout: (callback) => timers.push(callback),
    addEventListener: () => {},
    ym: (_counterId, event, callback) => {
      if (event === 'getClientID') callbacks.push(callback);
    },
  };
  class MessengerLink {
    closest() { return this; }
  }
  const documentEvents = new Map();
  const document = {
    readyState: 'loading', referrer: '', createElement: () => ({}),
    addEventListener: (type, callback) => documentEvents.set(type, callback),
  };
  const payload = 'yd_test_ClientId_appears_later';
  const destination = 'https://max.ru/example_bot?start=' + payload;
  runInNewContext(tracking, {
    window, document, URL, URLSearchParams, AbortSignal, Element: MessengerLink,
    fetch: async (url, options) => {
      requests.push({ url, body: JSON.parse(options.body), keepalive: options.keepalive });
      return { ok: true, json: async () => ({ start_payload: payload, destination_url: destination }) };
    },
  });

  const pendingLink = window.tgAttributedMessengerUrl(
    'max', 'site_meeting_timurgromov__home__inline_consultation', 'site_meeting_after_prices',
  );
  assert.equal(callbacks.length, 1);
  timers.shift()();
  assert.equal(await pendingLink, destination);
  assert.equal(requests.length, 1);
  assert.equal(requests[0].body.client_id, null);
  assert.equal(requests[0].body.cta_code, 'site_meeting_after_prices');

  documentEvents.get('click')({ target: new MessengerLink() });
  assert.equal(callbacks.length, 2, 'the real click retries after the prefetch timed out');
  callbacks.shift()('123456789012345678');
  callbacks.shift()('123456789012345678');
  await Promise.resolve();
  assert.equal(requests.length, 2);
  assert.ok(requests[1].url.endsWith('/metrika-attribution/client-id'));
  assert.deepEqual(requests[1].body, { start_payload: payload, client_id: '123456789012345678' });
  assert.equal(requests[1].keepalive, true);
  console.log('Built homepage: a late Metrika ClientID updates the original MAX token');

  function acquisitionFor(storage, href, referrer = '') {
    const window = {
      location: new URL(href),
      localStorage: {
        getItem: (key) => storage.get(key) ?? null,
        setItem: (key, value) => storage.set(key, value),
      },
      sessionStorage: { getItem: () => null },
      addEventListener() {},
    };
    const document = { readyState: 'loading', referrer, addEventListener() {} };
    runInNewContext(tracking, { window, document, URL, URLSearchParams });
    return window.tgGetTrackingBundle();
  }

  const saved = new Map();
  const home = 'https://timurgromov.ru/';
  const article = home + 'articles/plan-podgotovki-k-svadbe/';
  assert.equal(acquisitionFor(saved, home).attribution_context.channel, 'direct');
  assert.equal(acquisitionFor(saved, article, 'https://www.timurgromov.ru/').attribution_context.channel, 'direct');
  const searchEntry = acquisitionFor(saved, article, 'https://yandex.ru/');
  assert.equal(searchEntry.attribution_context.channel, 'organic');
  assert.equal(searchEntry.attribution_context.engine, 'yandex');
  assert.equal(searchEntry.attribution_context.landing_path, '/articles/plan-podgotovki-k-svadbe/');
  assert.equal(acquisitionFor(saved, home).attribution_context.engine, 'yandex');
  assert.equal(acquisitionFor(saved, home, 'https://www.google.com/').attribution_context.engine, 'yandex');

  const internal = new Map();
  acquisitionFor(internal, article, home);
  assert.equal(acquisitionFor(internal, home, 'https://yandex.ru/').attribution_context.engine, 'yandex');

  const jubilee = new Map();
  const jubileePage = home + 'yubiley/';
  acquisitionFor(jubilee, jubileePage);
  assert.equal(acquisitionFor(jubilee, jubileePage, 'https://yandex.ru/').attribution_context.channel, 'direct');

  const paid = acquisitionFor(new Map(), home + '?yclid=test', 'https://yandex.ru/');
  assert.equal(paid.attribution_context.channel, 'paid');
  console.log('Built homepage: a search visit replaces an unidentified wedding source');

  const aiEntry = acquisitionFor(new Map(), home + '?utm_source=chatgpt.com');
  assert.equal(aiEntry.attribution_context.channel, 'ai');
  assert.equal(aiEntry.attribution_context.source, 'chatgpt');
  assert.equal(aiEntry.attribution_context.source_basis, 'utm_source');

  const schemas = [...homepage.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
    .map((match) => JSON.parse(match[1]));
  const service = schemas.flatMap((item) => item['@graph'] ?? []).find((item) => item['@type'] === 'Service');
  assert.equal(service?.provider['@id'], 'https://timurgromov.ru/#timur-gromov');
  assert.deepEqual(service.areaServed.map(({ name }) => name), ['Москва', 'Московская область']);
}

console.log('Direct attribution contract: OK');
