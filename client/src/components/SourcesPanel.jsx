import React from 'react';
import Icon from './Icon.jsx';

const sourceLabels = {
  'hatching-rules.md': 'Hatching rules',
  'creature-types.md': 'Creature types',
  'biomes.md': 'Biomes',
  'evolution-rules.md': 'Evolution rules',
};

export default function SourcesPanel({ sources }) {
  if (!sources?.length) return null;
  return (
    <details className="sources">
      <summary>Creature lore <Icon name="chevron" /></summary>
      <p>Local lore that helped choose its ability and evolution hint.</p>
      <ul>{sources.map((source) => <li key={source}>{sourceLabels[source] || source}</li>)}</ul>
    </details>
  );
}
