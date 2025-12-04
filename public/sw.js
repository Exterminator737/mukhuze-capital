// Minimal no-op Service Worker to avoid 404s during development
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (event) => {
  event.waitUntil(self.clients.claim());
});
self.addEventListener("fetch", () => {
  // No caching; pass-through
});
