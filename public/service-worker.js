const CACHE_NAME = 'lead-app-shell-v3';

self.addEventListener('install', event => {
    event.waitUntil((async () => {
        const cache = await caches.open(CACHE_NAME);
        const response = await fetch('/', { cache: 'reload' });
        if (!response.ok) throw new Error(`Unable to cache the LEAD app shell (${response.status}).`);
        await cache.put('/', response.clone());
        await cache.put('/index.html', response.clone());
        const html = await response.text();
        const assets = [...html.matchAll(/(?:src|href)="([^"]+\.(?:js|css)(?:\?[^"]*)?)"/g)]
            .map(match => match[1]);
        const required = ['/service-worker.js', '/lead-app.js', '/lead-assistant.js', '/i18n-global.js', ...assets];
        for (const asset of new Set(required)) {
            const assetResponse = await fetch(asset);
            if (assetResponse.ok) await cache.put(asset, assetResponse);
        }
        await self.skipWaiting();
    })());
});

self.addEventListener('activate', event => {
    event.waitUntil((async () => {
        const keys = await caches.keys();
        await Promise.all(keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key)));
        await self.clients.claim();
    })());
});

self.addEventListener('fetch', event => {
    const request = event.request;
    const url = new URL(request.url);
    if (request.method !== 'GET' || url.origin !== self.location.origin) return;

    if (request.mode === 'navigate') {
        event.respondWith((async () => {
            try {
                const response = await fetch(request);
                const cache = await caches.open(CACHE_NAME);
                await cache.put('/index.html', response.clone());
                return response;
            } catch (error) {
                const cached = await caches.match('/index.html');
                if (cached) return cached;
                throw error;
            }
        })());
        return;
    }

    if (request.destination === 'script' || request.destination === 'style' ||
        /\.(?:js|css)$/.test(url.pathname)) {
        event.respondWith((async () => {
            try {
                const response = await fetch(request);
                if (response.ok) {
                    const cache = await caches.open(CACHE_NAME);
                    await cache.put(request, response.clone());
                }
                return response;
            } catch (error) {
                const cached = await caches.match(request);
                if (cached) return cached;
                throw error;
            }
        })());
        return;
    }

    event.respondWith((async () => {
        const cached = await caches.match(request);
        if (cached) return cached;
        const response = await fetch(request);
        if (response.ok) {
            const cache = await caches.open(CACHE_NAME);
            await cache.put(request, response.clone());
        }
        return response;
    })());
});
