const SESSION_TOKEN_KEY = "pratham-portfolio-session-token";
const API_BASE =
  process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8080";

export async function initSession(): Promise<void> {
  try {
    if (typeof window === "undefined") return;
    if (localStorage.getItem(SESSION_TOKEN_KEY)) return;

    const res = await fetch(`${API_BASE}/auth/sessions/me`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ service: "pratham-portfolio" }),
    });

    if (!res.ok) return;

    const data = await res.json();
    localStorage.setItem(SESSION_TOKEN_KEY, data.session_token);
  } catch {
    // silent — session tracking is optional
  }
}
