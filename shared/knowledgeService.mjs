import knowledgeEntries from './knowledgeEntries.mjs';

// Preserve the original local retrieval order and matching rules.
export function retrieveKnowledge(creatureType) {
  const type = creatureType.toLowerCase();
  const relevant = knowledgeEntries.filter((entry) => {
    const content = entry.content.toLowerCase();
    return content.includes(type) || content.includes('incubation') ||
      content.includes('hatch') || content.includes('biome');
  });

  const results = relevant.slice(0, 4);
  if (results.length < 2) {
    results.push(...knowledgeEntries.slice(0, 2 - results.length));
  }
  return results;
}

export function extractSourceNames(entries) {
  return [...new Set(entries.map((entry) => entry.source))];
}
