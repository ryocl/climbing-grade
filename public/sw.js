const CACHE_NAME = "climbing-note-v1";
const NETWORK_TIMEOUT_MS = 3000;

const PRECACHE_PAGES = [
  "/",
  "/perceived-grade",
  "/glossary",
  "/glossary/moves",
  "/glossary/quotes",
  "/glossary/terms",
];

const ASSET_PATTERN = /\/_next\/(?:static\/|image\?)[^"'\s\\),]+/g;

function extractAssets(html) {
  const matches = html.match(ASSET_PATTERN) ?? [];
  return new Set(matches.map((asset) => asset.replaceAll("&amp;", "&")));
}

async function precache() {
  const cache = await caches.open(CACHE_NAME);
  await Promise.all(
    PRECACHE_PAGES.map(async (page) => {
      try {
        const response = await fetch(page, { cache: "no-cache" });
        if (!response.ok) return;
        const html = await response.clone().text();
        await cache.put(page, response);
        const assets = extractAssets(html);
        await Promise.all(
          [...assets].map(async (asset) => {
            if (await cache.match(asset, { ignoreVary: true })) return;
            try {
              await cache.add(asset);
            } catch {
              // Ignore individual asset failures so install still succeeds.
            }
          }),
        );
      } catch {
        // Ignore pages that fail to load; they are cached on first visit.
      }
    }),
  );
  try {
    await cache.add("/manifest.webmanifest");
  } catch {
    // The manifest is cached on its next request instead.
  }
}

self.addEventListener("install", (event) => {
  event.waitUntil(precache().then(() => self.skipWaiting()));
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(
        keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key)),
      );
      await self.clients.claim();
    })(),
  );
});

function timeout(ms) {
  return new Promise((_, reject) => {
    setTimeout(() => reject(new Error("timeout")), ms);
  });
}

async function networkFirstPage(request) {
  const cache = await caches.open(CACHE_NAME);
  const cacheKey = new URL(request.url).pathname;
  const networkPromise = fetch(request).then(async (response) => {
    if (response.ok) await cache.put(cacheKey, response.clone());
    return response;
  });
  try {
    return await Promise.race([networkPromise, timeout(NETWORK_TIMEOUT_MS)]);
  } catch {
    const cached = await cache.match(cacheKey);
    if (cached) return cached;
    try {
      return await networkPromise;
    } catch {
      return new Response(
        '<!doctype html><html lang="ja"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>オフライン</title><body style="font-family:sans-serif;padding:2rem"><p>オフラインのため、このページは表示できません。</p><p><a href="/">トップへ戻る</a></p></body></html>',
        { status: 503, headers: { "Content-Type": "text/html; charset=utf-8" } },
      );
    }
  }
}

async function cacheFirst(request) {
  const cache = await caches.open(CACHE_NAME);
  const cached = await cache.match(request);
  if (cached) return cached;
  const response = await fetch(request);
  if (response.ok) await cache.put(request, response.clone());
  return response;
}

async function staleWhileRevalidate(event) {
  const cache = await caches.open(CACHE_NAME);
  const cached = await cache.match(event.request, { ignoreVary: true });
  const networkPromise = fetch(event.request).then(async (response) => {
    if (response.ok) await cache.put(event.request, response.clone());
    return response;
  });
  if (cached) {
    event.waitUntil(networkPromise.catch(() => undefined));
    return cached;
  }
  return networkPromise;
}

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname.startsWith("/_vercel/")) return;
  if (request.headers.get("RSC") === "1") return;

  if (request.mode === "navigate") {
    event.respondWith(networkFirstPage(request));
    return;
  }

  if (url.pathname.startsWith("/_next/static/")) {
    event.respondWith(cacheFirst(request));
    return;
  }

  if (
    url.pathname.startsWith("/_next/image") ||
    url.pathname.startsWith("/images/") ||
    url.pathname === "/manifest.webmanifest"
  ) {
    event.respondWith(staleWhileRevalidate(event));
  }
});
