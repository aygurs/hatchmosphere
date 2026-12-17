import React from 'react';
import { determineCreatureType } from '../../../shared/creatureEngine.mjs';
import { creatureTypes } from '../data/environment.js';
import HatchButton from './HatchButton.jsx';

export default function EggPanel({ reading, isHatching, onHatch, canHatch }) {
  const type = reading ? determineCreatureType(reading) : 'Unknown';

  return (
    <section className={`panel egg-panel type-${type.toLowerCase()}`}>
      <div className="panel-heading">
        <h2>Current egg</h2>
        <span className="connection-status"><span className="status-dot" />{isHatching ? 'Hatching' : canHatch ? 'Ready to hatch' : 'Waiting'}</span>
      </div>
      <div className="egg-stage" aria-hidden="true">
        <div className="egg-orbit orbit-outer" />
        <div className="egg-orbit" />
        <div className={`egg-art ${isHatching ? 'egg-shaking' : ''}`}><div className="egg-speckles" /></div>
        <div className="egg-shadow" />
      </div>
      <div className="egg-copy" aria-live="polite">
        <h3>{isHatching ? 'Something is hatching…' : type === 'Unknown' ? 'Mystery egg' : `${type} egg`}</h3>
        <p>{isHatching ? 'Hold tight! It is almost here.' : creatureTypes[type].description}</p>
      </div>
      <HatchButton onHatch={onHatch} isHatching={isHatching} disabled={!canHatch} />
    </section>
  );
}
