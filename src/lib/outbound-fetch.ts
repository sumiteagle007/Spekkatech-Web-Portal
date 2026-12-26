const DEFAULT_TIMEOUT_MS = 8_000;

export async function fetchWithTimeout(url: string | URL, init: RequestInit = {}, timeoutMs = DEFAULT_TIMEOUT_MS) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, {
      ...init,
      signal: controller.signal,
      redirect: init.redirect ?? "error",
    });
  } finally {
    clearTimeout(timer);
  }
}
