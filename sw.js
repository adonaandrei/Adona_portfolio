// Keep this cache private to this project, even if other Pages sites share the origin.
const root = new URL(self.registration.scope);
const cacheName = "portfolio:" + root.pathname + ":v1";
const maxWait = 450;
const maxAge = 24 * 60 * 60 * 1000;

function canStore(response, page) {
  if (!response.ok || response.status !== 200 || response.redirected) return false;
  if (/no-store|private/i.test(response.headers.get("Cache-Control") || "")) return false;
  const type = response.headers.get("Content-Type") || "";
  return page ? /^text\/html\b/i.test(type) : /^image\/webp\b/i.test(type);
}

async function remember(url, response, page) {
  const cache = await caches.open(cacheName);
  if (response.status === 404 || response.status === 410) {
    await cache.delete(url);
  } else if (canStore(response, page)) {
    await cache.put(url, response);
  }
}

async function saved(url) {
  const cache = await caches.open(cacheName);
  const copy = await cache.match(url);
  if (!copy) return null;
  const date = Date.parse(copy.headers.get("Date"));
  if (!Number.isFinite(date) || Date.now() - date > maxAge) {
    await cache.delete(url);
    return null;
  }
  return copy;
}

self.addEventListener("install", event => {
  // Seed only the public homepage and portrait. Never block installation on cache failure.
  const seed = async (path, page) => {
    const url = new URL(path, root).href;
    const response = await fetch(url, {cache: "force-cache", credentials: "omit"});
    await remember(url, response, page);
  };
  event.waitUntil(Promise.allSettled([
    seed("./", true), seed("assets/profile/ADONA2X2.webp", false)
  ]));
});

self.addEventListener("activate", event => {
  if (self.registration.navigationPreload) {
    event.waitUntil(self.registration.navigationPreload.enable().catch(() => {}));
  }
});

self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET" || request.headers.has("Range") || request.headers.has("Authorization")) return;
  const url = new URL(request.url);
  if (url.origin !== root.origin || url.search || !url.pathname.startsWith(root.pathname)) return;
  const file = url.pathname.slice(root.pathname.length);
  const page = request.mode === "navigate" && (file === "" || file === "index.html");
  const image = request.destination === "image" && /^assets\/(profile|projects|certificates|badges)\/.+\.webp$/i.test(file);
  if (!page && !image) return;

  const key = page ? root.href : url.href;
  const cached = saved(key).catch(() => null);
  // Race the network against a bounded wait for a recent copy. Refresh it in the
  // background even if the visitor has already received the saved page.
  const network = (async () => {
    const preload = page && await event.preloadResponse?.catch(() => null);
    return preload || fetch(request);
  })();
  event.waitUntil(network.then(response => remember(key, response.clone(), page)).catch(() => {}));
  event.respondWith((async () => {
    const result = network.then(async response =>
      response.status >= 500 ? (await cached || response) : response
    ).catch(async error => {
      const fallback = await cached;
      if (fallback) return fallback;
      throw error;
    });
    if (request.cache === "reload" || request.cache === "no-store") return result;
    let timer;
    const timeout = new Promise(resolve => {
      timer = setTimeout(() => resolve(cached), maxWait);
    });
    try {
      return (await Promise.race([result, timeout])) || result;
    } finally {
      clearTimeout(timer);
    }
  })());
});
