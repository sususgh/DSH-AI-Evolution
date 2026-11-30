import { mkdir, readFile, appendFile } from "node:fs/promises";
import { dirname } from "node:path";
import { randomUUID, createHash } from "node:crypto";
import { sanitizeSourceText } from "./safety.js";

export class KnowledgeStore {
  constructor(filePath) {
    this.filePath = filePath;
  }

  async #ready() {
    await mkdir(dirname(this.filePath), { recursive: true });
  }

  async list() {
    await this.#ready();
    let raw = "";
    try { raw = await readFile(this.filePath, "utf8"); }
    catch (error) { if (error.code !== "ENOENT") throw error; }
    return raw.split("\n").filter(Boolean).flatMap(line => {
      try { return [JSON.parse(line)]; } catch { return []; }
    });
  }

  async add({ title, content, source = "manual", tags = [] }) {
    const clean = sanitizeSourceText(content);
    if (!clean) throw new Error("Knowledge content cannot be empty.");
    const digest = createHash("sha256").update(clean).digest("hex");
    const records = await this.list();
    const duplicate = records.find(item => item.digest === digest);
    if (duplicate) return { ...duplicate, duplicate: true };

    const record = {
      id: randomUUID(),
      title: sanitizeSourceText(title || "Untitled", 200),
      content: clean,
      source: sanitizeSourceText(source, 500),
      tags: Array.isArray(tags) ? tags.slice(0, 20).map(tag => sanitizeSourceText(tag, 50)) : [],
      digest,
      createdAt: new Date().toISOString()
    };
    await this.#ready();
    await appendFile(this.filePath, JSON.stringify(record) + "\n", { mode: 0o600 });
    return record;
  }

  async remove(id) {
    const { writeFile } = await import("node:fs/promises");
    const remaining = (await this.list()).filter(item => item.id !== id);
    await this.#ready();
    await writeFile(this.filePath, remaining.map(item => JSON.stringify(item)).join("\n") + (remaining.length ? "\n" : ""), { mode: 0o600 });
    return remaining.length;
  }
}
