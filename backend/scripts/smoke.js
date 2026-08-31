#!/usr/bin/env node
/**
 * Lightweight API smoke checks (no DB required for /health).
 * Usage: API_BASE=http://localhost:5000 node scripts/smoke.js
 */
const base = (process.env.API_BASE || "http://localhost:5000").replace(/\/$/, "");

async function check(name, fn) {
  try {
    await fn();
    console.log(`ok   ${name}`);
  } catch (err) {
    console.error(`fail ${name}: ${err.message}`);
    process.exitCode = 1;
  }
}

async function json(path, init) {
  const res = await fetch(`${base}${path}`, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      ...(init?.headers || {}),
    },
  });
  const body = await res.json().catch(() => ({}));
  return { res, body };
}

await check("GET /api/health", async () => {
  const { res, body } = await json("/api/health");
  if (!res.ok) throw new Error(`status ${res.status}`);
  if (!body.status) throw new Error("missing status");
});

await check("GET /api/products", async () => {
  const { res, body } = await json("/api/products");
  if (!res.ok) throw new Error(`status ${res.status}`);
  if (!body.items || !Array.isArray(body.items)) {
    throw new Error("expected { items: [] }");
  }
});

await check("GET /api/menu", async () => {
  const { res, body } = await json("/api/menu");
  if (!res.ok) throw new Error(`status ${res.status}`);
  if (!body.mainMenu) throw new Error("missing mainMenu");
});

await check("POST /api/orders validation", async () => {
  const { res, body } = await json("/api/orders", {
    method: "POST",
    body: JSON.stringify({}),
  });
  if (res.status !== 400) throw new Error(`expected 400, got ${res.status}`);
  if (body.code !== "VALIDATION_ERROR") {
    throw new Error(`expected VALIDATION_ERROR, got ${body.code}`);
  }
});

await check("POST /api/auth/login validation", async () => {
  const { res } = await json("/api/auth/login", {
    method: "POST",
    body: JSON.stringify({ email: "bad", password: "x" }),
  });
  if (res.status !== 400 && res.status !== 401) {
    throw new Error(`unexpected status ${res.status}`);
  }
});

console.log(process.exitCode ? "Smoke finished with failures" : "Smoke passed");
