import { enqueueMutation } from "./offlineQueue";

type ApiOptions = RequestInit & { queueWhenOffline?: boolean };

export async function apiFetch<T>(path: string, options: ApiOptions = {}): Promise<T> {
  const method = String(options.method || "GET").toUpperCase();
  const body = typeof options.body === "string" ? options.body : undefined;
  if (method !== "GET" && options.queueWhenOffline !== false && typeof navigator !== "undefined" && !navigator.onLine) {
    enqueueMutation({ path, method, body: body || "" });
    throw new Error("offline-queued");
  }
  const response = await fetch(path, { ...options, credentials: "include", headers: { "Content-Type": "application/json", ...(options.headers || {}) } });
  const contentType = response.headers.get("content-type") || "";
  const payload = contentType.includes("application/json") ? await response.json() : await response.text();
  if (!response.ok) throw new Error(typeof payload === "object" && payload && "error" in payload ? String((payload as { error: unknown }).error) : `Request failed with ${response.status}`);
  return payload as T;
}
