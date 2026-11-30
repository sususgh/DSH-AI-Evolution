import { markUntrusted } from "./safety.js";

const tokenize = value => String(value).toLowerCase().match(/[\p{L}\p{N}_-]{2,}/gu) ?? [];

export function searchKnowledge(records, query, limit = 5) {
  const terms = [...new Set(tokenize(query))];
  if (!terms.length) return [];
  return records.map(record => {
    const haystack = tokenize([record.title, record.content, ...(record.tags ?? [])].join(" "));
    const counts = new Map();
    for (const term of haystack) counts.set(term, (counts.get(term) ?? 0) + 1);
    const score = terms.reduce((sum, term) => sum + Math.min(counts.get(term) ?? 0, 4), 0);
    return { record, score };
  }).filter(item => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, Math.max(1, Math.min(Number(limit) || 5, 20)))
    .map(item => ({ ...item.record, score: item.score }));
}

export function buildContext(matches, maxChars = 6000) {
  let output = "";
  for (const item of matches) {
    const block = markUntrusted(`Title: ${item.title}\nSource: ${item.source}\n${item.content}`);
    if (output.length + block.length > maxChars) break;
    output += (output ? "\n\n" : "") + block;
  }
  return output;
}
