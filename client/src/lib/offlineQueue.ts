const QUEUE_KEY = "woms-offline-mutations";
export type QueuedMutation = { path: string; method: string; body: string };

export function enqueueMutation(mutation: QueuedMutation) {
  try {
    const queued = JSON.parse(localStorage.getItem(QUEUE_KEY) || "[]") as QueuedMutation[];
    localStorage.setItem(QUEUE_KEY, JSON.stringify([...queued, mutation]));
    window.dispatchEvent(new CustomEvent("woms-offline-queued"));
  } catch { /* Storage may be unavailable in private contexts. */ }
}

export async function flushQueuedMutations() {
  if (typeof navigator !== "undefined" && !navigator.onLine) return;
  try {
    const queued = JSON.parse(localStorage.getItem(QUEUE_KEY) || "[]") as QueuedMutation[];
    if (!queued.length) return;
    const remaining: QueuedMutation[] = [];
    for (const mutation of queued) {
      try {
        const response = await fetch(mutation.path, { method: mutation.method, credentials: "include", headers: { "Content-Type": "application/json" }, body: mutation.body });
        if (!response.ok) remaining.push(mutation);
      } catch { remaining.push(mutation); }
    }
    localStorage.setItem(QUEUE_KEY, JSON.stringify(remaining));
    window.dispatchEvent(new CustomEvent("woms-offline-synced", { detail: { count: queued.length - remaining.length } }));
  } catch { /* Keep the queue intact when storage is unavailable. */ }
}
