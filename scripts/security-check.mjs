// Usage: node scripts/security-check.mjs [baseUrl]   (default http://localhost:3000)
// Run against `npm run build && npm start` for production-accurate results. Sends NO real emails.
// The rate-limit test runs last; restart the server afterwards to reset the in-memory counter.
const base = (process.argv[2] ?? "http://localhost:3000").replace(/\/$/, "");
const origin = new URL(base).origin;
let failed = 0;
const ok = (name, pass, extra = "") => { console.log(`${pass ? "PASS" : "FAIL"}  ${name}${extra ? " — " + extra : ""}`); if (!pass) failed++; };
const post = (body, headers = {}) => fetch(`${base}/api/contact`, { method: "POST", headers: { "Content-Type": "application/json", ...headers }, body: typeof body === "string" ? body : JSON.stringify(body) });

const home = await fetch(base);
const h = (k) => home.headers.get(k);
ok("Content-Security-Policy present", !!h("content-security-policy"));
ok("CSP blocks framing + objects", /frame-ancestors 'none'/.test(h("content-security-policy") ?? "") && /object-src 'none'/.test(h("content-security-policy") ?? ""));
ok("X-Content-Type-Options: nosniff", h("x-content-type-options") === "nosniff");
ok("X-Frame-Options: DENY", h("x-frame-options") === "DENY");
ok("Referrer-Policy set", !!h("referrer-policy"));
ok("Permissions-Policy set", !!h("permissions-policy"));
ok("X-Powered-By hidden", !h("x-powered-by"));
if (base.startsWith("https://")) ok("HSTS present", !!h("strict-transport-security")); else console.log("SKIP  HSTS (only checked on https)");

const valid = { name: "Test Person", email: "test@example.com", projectType: "YouTube editing", budget: "", description: "Testing the contact form hardening.", deadline: "" };
let r = await post({ ...valid, website: "", startedAt: Date.now() - 10000 }); // no Origin header
ok("Rejects request without Origin", r.status === 403, `status ${r.status}`);
r = await post({ ...valid, website: "", startedAt: Date.now() - 10000 }, { Origin: "https://evil.example" });
ok("Rejects cross-origin request", r.status === 403, `status ${r.status}`);
r = await post("not json", { Origin: origin });
ok("Rejects malformed JSON", r.status === 400, `status ${r.status}`);
r = await post({ ...valid, email: "nope", startedAt: Date.now() - 10000, website: "" }, { Origin: origin });
ok("Rejects invalid email (server-side)", r.status === 400, `status ${r.status}`);
r = await post({ ...valid, website: "http://spam", startedAt: Date.now() - 10000 }, { Origin: origin });
ok("Rejects honeypot filled", r.status === 400, `status ${r.status}`);
r = await post({ ...valid, website: "", startedAt: Date.now() }, { Origin: origin });
ok("Rejects instant (bot-speed) submit", r.status === 400, `status ${r.status}`);
r = await post({ ...valid, description: "x".repeat(5000), website: "", startedAt: Date.now() - 10000 }, { Origin: origin });
ok("Rejects oversized description", r.status === 400 || r.status === 413, `status ${r.status}`);

let limited = false;
for (let i = 0; i < 8 && !limited; i++) limited = (await post("x", { Origin: origin })).status === 429;
ok("Rate limit returns 429", limited);

console.log(failed ? `\n${failed} check(s) FAILED` : "\nAll checks passed");
process.exit(failed ? 1 : 0);
