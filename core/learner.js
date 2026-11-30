import { sanitizeSourceText } from "./safety.js";

export class Learner {
  constructor(store) { this.store = store; }

  async learn({ title, content, source, tags }) {
    return this.store.add({
      title: sanitizeSourceText(title || "Learned note", 200),
      content: sanitizeSourceText(content),
      source: source || "manual",
      tags
    });
  }

  async recall(query, limit = 5) {
    const { searchKnowledge } = await import("./retriever.js");
    return searchKnowledge(await this.store.list(), query, limit);
  }
}
