const SESSION_TOKEN_KEY = "pratham-portfolio-session-token";
const API_BASE =
  process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8080";

async function postEvent(body: Record<string, unknown>): Promise<void> {
  try {
    if (typeof window === "undefined") return;
    const sessionToken = localStorage.getItem(SESSION_TOKEN_KEY);
    const headers: Record<string, string> = {
      "Content-Type": "application/json",
    };
    if (sessionToken) {
      headers["X-Session-Token"] = sessionToken;
    }

    await fetch(`${API_BASE}/events`, {
      method: "POST",
      headers,
      body: JSON.stringify(body),
    });
  } catch {
    // silent — event tracking is optional
  }
}

export async function trackClick(
  element: string,
  metadata?: Record<string, unknown>
): Promise<void> {
  return postEvent({
    event_type: "click",
    element,
    path: window.location.pathname,
    metadata,
  });
}

export async function trackPageVisit(path: string): Promise<void> {
  return postEvent({
    event_type: "page-visit",
    path,
  });
}
