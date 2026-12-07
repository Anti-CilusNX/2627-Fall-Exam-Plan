// ============================================================================
// Vercel Edge Middleware — Passcode Protection for Exam Revision Hub
// Works on Vercel Free (Hobby) Plan with zero external dependencies.
// Protects all HTML pages, JS/CSS, and /materials/* PDF/PPTX files.
// Set SITE_PASSWORD in Vercel Project Settings -> Environment Variables.
// ============================================================================

export const config = {
  matcher: ["/((?!robots\\.txt$).*)"]
};

const COOKIE_NAME = "exam_hub_session";
const MAX_AGE_SECONDS = 60 * 60 * 24 * 30; // 30 days

async function signToken(payload, secret) {
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey(
    "raw",
    enc.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const sigBuf = await crypto.subtle.sign("HMAC", key, enc.encode(payload));
  const sigHex = Array.from(new Uint8Array(sigBuf))
    .map(b => b.toString(16).padStart(2, "0"))
    .join("");
  return `${payload}.${sigHex}`;
}

function timingSafeEqual(a, b) {
  if (typeof a !== "string" || typeof b !== "string" || a.length !== b.length) {
    return false;
  }
  let diff = 0;
  for (let i = 0; i < a.length; i++) {
    diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return diff === 0;
}

async function verifySessionCookie(cookieHeader, secret) {
  if (!cookieHeader || !secret) return false;
  const cookies = cookieHeader.split(";").map(c => c.trim());
  const entry = cookies.find(c => c.startsWith(`${COOKIE_NAME}=`));
  if (!entry) return false;

  const token = decodeURIComponent(entry.slice(COOKIE_NAME.length + 1));
  const lastDot = token.lastIndexOf(".");
  if (lastDot === -1) return false;

  const payload = token.slice(0, lastDot);
  const expected = await signToken(payload, secret);
  if (!timingSafeEqual(token, expected)) return false;

  // Check expiration
  const parts = payload.split(".");
  const exp = Number(parts[1]);
  if (!Number.isFinite(exp) || Date.now() > exp) return false;

  return true;
}

function sanitizeNextPath(nextVal) {
  if (!nextVal || typeof nextVal !== "string") return "/";
  if (!nextVal.startsWith("/") || nextVal.startsWith("//")) return "/";
  if (nextVal.startsWith("/login") || nextVal.startsWith("/logout")) return "/";
  return nextVal;
}

function renderLoginHtml({ error = "", nextPath = "/", missingConfig = false }) {
  const safeNext = nextPath.replace(/"/g, "&quot;").replace(/</g, "&lt;");
  const safeError = error.replace(/</g, "&lt;").replace(/>/g, "&gt;");

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="robots" content="noindex, nofollow">
  <title>Sign In — Exam Revision Hub</title>
  <style>
    :root { color-scheme: light dark; }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      min-height: 100vh;
      display: grid;
      place-items: center;
      padding: 20px;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Inter, sans-serif;
      background: #f6f7f9;
      color: #0f172a;
    }
    @media (prefers-color-scheme: dark) {
      body { background: #0b1120; color: #f1f5f9; }
      .card { background: #131c31 !important; border-color: #263449 !important; }
      input { background: #0b1120 !important; border-color: #334155 !important; color: #f1f5f9 !important; }
      .sub { color: #94a3b8 !important; }
    }
    .card {
      width: 100%;
      max-width: 390px;
      background: #ffffff;
      border: 1px solid #e2e8f0;
      border-radius: 16px;
      padding: 28px 26px;
      box-shadow: 0 8px 24px rgba(15, 23, 42, 0.06);
    }
    .badge {
      width: 38px;
      height: 38px;
      border-radius: 10px;
      background: #2563eb;
      color: #fff;
      font-weight: 700;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      margin-bottom: 14px;
    }
    h1 { margin: 0 0 6px; font-size: 1.25rem; }
    .sub { margin: 0 0 20px; font-size: 0.88rem; color: #64748b; line-height: 1.5; }
    label { display: block; font-size: 0.82rem; font-weight: 600; margin-bottom: 6px; }
    input[type="password"] {
      width: 100%;
      padding: 11px 12px;
      border-radius: 8px;
      border: 1px solid #cbd5e1;
      font-size: 0.95rem;
      outline: none;
      margin-bottom: 14px;
    }
    input[type="password"]:focus { border-color: #2563eb; }
    button {
      width: 100%;
      padding: 11px 14px;
      border: none;
      border-radius: 8px;
      background: #2563eb;
      color: #ffffff;
      font-size: 0.92rem;
      font-weight: 600;
      cursor: pointer;
    }
    button:hover { filter: brightness(1.06); }
    .err {
      margin-bottom: 14px;
      padding: 10px 12px;
      border-radius: 8px;
      background: rgba(220, 38, 38, 0.1);
      border: 1px solid rgba(220, 38, 38, 0.3);
      color: #dc2626;
      font-size: 0.84rem;
    }
  </style>
</head>
<body>
  <main class="card">
    <div class="badge">R</div>
    <h1>Exam Revision Hub</h1>
    <p class="sub">Enter your personal passcode to access your revision notes, slides, and exercises.</p>
    ${safeError ? `<div class="err">${safeError}</div>` : ""}
    ${
      missingConfig
        ? `<div class="err">Setup incomplete: Add <code>SITE_PASSWORD</code> in Vercel Project Settings &rarr; Environment Variables, then redeploy.</div>`
        : `<form method="POST" action="/login">
            <input type="hidden" name="next" value="${safeNext}">
            <label for="passcode">Passcode</label>
            <input id="passcode" name="password" type="password" autocomplete="current-password" required autofocus placeholder="Enter passcode">
            <button type="submit">Unlock Revision Hub</button>
          </form>`
    }
  </main>
</body>
</html>`;
}

export default async function middleware(request) {
  const url = new URL(request.url);
  const { pathname, search } = url;
  const sitePassword = process.env.SITE_PASSWORD;
  const signingSecret = process.env.COOKIE_SECRET || sitePassword || "";

  // Manual logout route (/logout)
  if (pathname === "/logout") {
    return new Response(null, {
      status: 302,
      headers: {
        Location: "/login",
        "Set-Cookie": `${COOKIE_NAME}=; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=0`,
        "Cache-Control": "no-store"
      }
    });
  }

  // Fail-closed if SITE_PASSWORD is not configured in Vercel yet
  if (!sitePassword) {
    return new Response(renderLoginHtml({ missingConfig: true }), {
      status: 503,
      headers: {
        "Content-Type": "text/html; charset=utf-8",
        "Cache-Control": "no-store",
        "X-Robots-Tag": "noindex, nofollow, noarchive"
      }
    });
  }

  // Handle /login (GET form + POST verification)
  if (pathname === "/login") {
    if (request.method === "POST") {
      const formData = await request.formData();
      const submitted = String(formData.get("password") || "");
      const nextPath = sanitizeNextPath(String(formData.get("next") || "/"));

      if (timingSafeEqual(submitted, sitePassword)) {
        const exp = Date.now() + MAX_AGE_SECONDS * 1000;
        const token = await signToken(`v1.${exp}`, signingSecret);
        return new Response(null, {
          status: 302,
          headers: {
            Location: nextPath,
            "Set-Cookie": `${COOKIE_NAME}=${encodeURIComponent(
              token
            )}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=${MAX_AGE_SECONDS}`,
            "Cache-Control": "no-store"
          }
        });
      }

      return new Response(
        renderLoginHtml({
          error: "Incorrect passcode. Please try again.",
          nextPath
        }),
        {
          status: 401,
          headers: {
            "Content-Type": "text/html; charset=utf-8",
            "Cache-Control": "no-store",
            "X-Robots-Tag": "noindex, nofollow, noarchive"
          }
        }
      );
    }

    const nextPath = sanitizeNextPath(url.searchParams.get("next") || "/");
    return new Response(renderLoginHtml({ nextPath }), {
      status: 200,
      headers: {
        "Content-Type": "text/html; charset=utf-8",
        "Cache-Control": "no-store",
        "X-Robots-Tag": "noindex, nofollow, noarchive"
      }
    });
  }

  // Verify session cookie for all other routes (HTML, JS, CSS, /materials/* PDFs)
  const isAuthed = await verifySessionCookie(
    request.headers.get("cookie") || "",
    signingSecret
  );

  if (isAuthed) {
    // Allow Vercel to serve the requested static file
    return new Response(null, {
      headers: {
        "x-middleware-next": "1"
      }
    });
  }

  // Redirect unauthenticated requests to /login and preserve target path
  const target = encodeURIComponent(sanitizeNextPath(pathname + search));
  return new Response(null, {
    status: 302,
    headers: {
      Location: `/login?next=${target}`,
      "Cache-Control": "no-store",
      "X-Robots-Tag": "noindex, nofollow, noarchive"
    }
  });
}
