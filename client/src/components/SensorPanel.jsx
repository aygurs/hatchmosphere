import React from 'react';
import Icon from './Icon.jsx';
import { sensorDefinitions } from '../data/environment.js';

function SensorMetric({ definition, value, editable, disabled, onChange }) {
  const { key, label, icon, unit, minimum, maximum, step } = definition;
  const hasValue = value !== null && value !== undefined;
  const percentage = hasValue ? Math.max(0, Math.min(100, (value - minimum) / (maximum - minimum) * 100)) : 0;

  return (
    <div className="sensor-metric">
      <label className="sensor-label" htmlFor={editable ? `sensor-${key}` : undefined}>
        <Icon name={icon} />{label}
      </label>
      <div className="sensor-value">{hasValue ? value : '–'}{unit && <span className="sensor-unit"> {unit}</span>}</div>
      {editable ? (
        <input id={`sensor-${key}`} type="range" min={minimum} max={maximum} step={step}
          value={value} onChange={(event) => onChange(key, Number(event.target.value))}
          disabled={disabled} aria-valuetext={`${value} ${unit}`} />
      ) : key !== 'interactionCount' ? (
        <div className="sensor-track" aria-hidden="true"><div style={{ width: `${percentage}%` }} /></div>
      ) : <span className="sensor-note">During incubation</span>}
    </div>
  );
}

export default function SensorPanel({ reading, isDemo, isHatching, onChange, onReset }) {
  return (
    <section className="sensor-section" aria-label="Environment">
      {isDemo && (
        <div className="demo-toolbar">
          <p>Adjust the conditions to see what hatches. Your real device won't be affected.</p>
          <button type="button" className="text-button" onClick={onReset} disabled={isHatching}><Icon name="reset" /> Reset values</button>
        </div>
      )}
      <div className="sensor-grid">
        {sensorDefinitions.map((definition) => (
          <SensorMetric key={definition.key} definition={definition} value={reading?.[definition.key]}
            editable={isDemo} disabled={isHatching} onChange={onChange} />
        ))}
      </div>
    </section>
  );
}
