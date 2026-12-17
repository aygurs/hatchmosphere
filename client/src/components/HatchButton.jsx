import React from 'react';
import Icon from './Icon.jsx';

export default function HatchButton({ onHatch, isHatching, disabled }) {
  return (
    <button type="button" className="primary-button" onClick={onHatch} disabled={isHatching || disabled}>
      <Icon name="egg" /><span>{isHatching ? 'Hatching…' : 'Hatch egg'}</span><Icon name="arrow" />
    </button>
  );
}
