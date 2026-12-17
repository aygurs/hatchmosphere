import React from 'react';
import CreatureMark from './CreatureMark.jsx';
import Rarity from './Rarity.jsx';
import { formatTime } from '../data/environment.js';

export default function HatchHistory({ creatures, onCreatureClick, selectedCreature, isHatching }) {
  return (
    <section className="history-section">
      <div className="panel-heading"><h2>Hatch history</h2><span className="muted">{creatures.length} this session</span></div>
      {creatures.length === 0 ? <p className="history-empty">Your discoveries will appear here.</p> : (
        <ul className="history-list">
          {creatures.map((creature, index) => (
            <li key={`${creature.hatchedAt}-${index}`}>
              <button type="button" className="history-item" disabled={isHatching}
                onClick={() => onCreatureClick(creature)} aria-pressed={selectedCreature === creature}>
                <CreatureMark type={creature.type} compact />
                <span className="history-name">{creature.name}</span>
                <span className="history-type">{creature.type}</span>
                <Rarity rarity={creature.rarity} />
                <time dateTime={creature.hatchedAt}>{formatTime(creature.hatchedAt)}</time>
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
