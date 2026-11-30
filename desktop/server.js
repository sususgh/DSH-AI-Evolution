import { createServer } from "node:http";
import { randomBytes, timingSafeEqual } from "node:crypto";
import { homedir } from "node:os";
import { join } from "node:path";
import { KnowledgeStore } from "../core/knowledge-store.js";
import { Learner } from "../core/learner.js";
import { isAllowedLocalOrigin } from "../core/safety.js";

const host = "127.0.0.1";
const port = Number(process.env.DSH_EVOLUTION_PORT || 43127);
const token = process.env.DSH_EVOLUTION_TOKEN || randomBytes(24).toString("hex");
const store = new KnowledgeStore(join(homedir(), ".dsh-ai-evolution", "knowledge.jsonl"));
const learner = new Learner(store);

function send(res, status, data) {
  res.writeHead(status, { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" });
  res.end(JSON.stringify(data));
}

function authorized(req) {
  const supplied = Buffer.from(req.headers.authorization?.replace(/^Bearer\s+/i, "") ?? "");
  const expected = Buffer.from(token);
  return supplied.length === expected.length && timingSafeEqual(supplied, expected);
}

const server = createServer(async (req, res) => {
  const origin = req.headers.origin;
  if (!isAllowedLocalOrigin(origin)) return send(res, 403, { error: "Origin not allowed" });
  if (req.method === "OPTIONS") {
    res.writeHead(204, { "access-control-allow-origin": origin || "null", "access-control-allow-methods": "GET,POST,DELETE,OPTIONS", "access-control-allow-headers": "authorization,content-type", "vary": "Origin" });
    return res.end();
  }
  if (!authorized(req)) return send(res, 401, { error: "Missing or invalid local bearer token" });
  try {
    const url = new URL(req.url, `http://${host}:${port}`);
    if (req.method === "GET" && url.pathname === "/health") return send(res, 200, { ok: true, service: "dsh-ai-evolution" });
    if (req.method === "GET" && url.pathname === "/knowledge") return send(res, 200, { items: await store.list() });
    if (req.method === "POST" && url.pathname === "/learn") {
      let body = "";
      for await (const chunk of req) { body += chunk; if (body.length > 30000) throw new Error("Request too large"); }
      return send(res, 201, await learner.learn(JSON.parse(body || "{}")));
    }
    if (req.method === "GET" && url.pathname === "/recall") {
      return send(res, 200, { matches: await learner.recall(url.searchParams.get("q") || "", 5) });
    }
    return send(res, 404, { error: "Not found" });
  } catch (error) {
    return send(res, 400, { error: error.message });
  }
});

server.listen(port, host, () => {
  console.log(`DSH AI Evolution local service: http://${host}:${port}`);
  console.log(`Local API token (keep private): ${token}`);
});
