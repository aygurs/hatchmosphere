import React from 'react';
import Icon from './Icon.jsx';
import { creatureTypes } from '../data/environment.js';

export default function CreatureMark({ type, compact = false }) {
  return (
    <span className={`creature-mark type-${type.toLowerCase()} ${compact ? 'creature-mark-small' : ''}`}>
      <Icon name={creatureTypes[type]?.icon || 'egg'} />
    </span>
  );
}
