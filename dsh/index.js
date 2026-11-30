import { homedir } from "node:os";
import { join } from "node:path";
import { KnowledgeStore } from "../core/knowledge-store.js";
import { Learner } from "../core/learner.js";
import { buildContext } from "../core/retriever.js";

export const name = "DSH AI Evolution";
export const inject = ["slots"];

export function apply(ctx) {
  const store = new KnowledgeStore(join(homedir(), ".dsh-ai-evolution", "knowledge.jsonl"));
  const learner = new Learner(store);

  const register = ctx?.tools?.register;
  if (typeof register !== "function") {
    ctx?.logger?.warn?.("[DSH AI Evolution] DSH tool registry unavailable; plugin loaded in safe no-op mode.");
    return;
  }

  register.call(ctx.tools, "evolution_learn", {
    description: "Save a user-approved knowledge note into local long-term memory.",
    parameters: {
      type: "object",
      properties: {
        title: { type: "string" },
        content: { type: "string" },
        source: { type: "string" },
        tags: { type: "array", items: { type: "string" } }
      },
      required: ["content"]
    },
    async execute(args) {
      return learner.learn(args ?? {});
    }
  });

  register.call(ctx.tools, "evolution_recall", {
    description: "Search local long-term knowledge memory and return relevant reference material.",
    parameters: {
      type: "object",
      properties: {
        query: { type: "string" },
        limit: { type: "integer", minimum: 1, maximum: 20 }
      },
      required: ["query"]
    },
    async execute(args) {
      const matches = await learner.recall(args?.query ?? "", args?.limit ?? 5);
      return {
        matches: matches.map(({ id, title, source, score, content }) => ({ id, title, source, score, content })),
        context: buildContext(matches)
      };
    }
  });

  ctx?.logger?.info?.("[DSH AI Evolution] Local knowledge tools registered.");
}
