import React from 'react';
import Icon from './Icon.jsx';
import CreatureMark from './CreatureMark.jsx';
import Rarity from './Rarity.jsx';
import SourcesPanel from './SourcesPanel.jsx';
import { formatTime } from '../data/environment.js';

export default function CreatureCard({ creature, isHatching }) {
  if (!creature) {
    return (
      <section className="panel creature-panel">
        <div className="panel-heading"><h2>Discovered creature</h2></div>
        <div className="empty-state">
          <span className="empty-mark"><Icon name="egg" /></span>
          <h3>{isHatching ? 'Almost there!' : 'No creature yet'}</h3>
          <p>{isHatching ? 'Your new friend is on its way.' : 'Hatch an egg to meet your first creature.'}</p>
        </div>
      </section>
    );
  }

  const traits = [
    { label: 'Personality', value: creature.personality },
    { label: 'Habitat', value: creature.habitat },
    { label: 'Ability', value: creature.ability },
    { label: 'Evolution hint', value: creature.evolutionHint },
  ];

  return (
    <section className="panel creature-panel creature-reveal" key={creature.hatchedAt} aria-label="Discovered creature">
      <div className="panel-heading"><h2>Discovered creature</h2><time className="muted" dateTime={creature.hatchedAt}>{formatTime(creature.hatchedAt)}</time></div>
      <div className="creature-heading">
        <div><h3>{creature.name}</h3><p>{creature.type} · <Rarity rarity={creature.rarity} /></p></div>
        <CreatureMark type={creature.type} />
      </div>
      <dl className="creature-traits">
        {traits.map((trait) => <div key={trait.label}><dt>{trait.label}</dt><dd>{trait.value}</dd></div>)}
      </dl>
      <div className="hatching-reason"><Icon name="info" /><div><h4>Why it hatched</h4><p>{creature.hatchingReason}</p></div></div>
      <SourcesPanel sources={creature.sourcesUsed} />
    </section>
  );
}
