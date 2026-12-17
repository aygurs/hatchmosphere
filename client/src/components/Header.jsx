import React from 'react';
import Icon from './Icon.jsx';

export default function Header({ mode, onModeChange, isHatching, deviceConnected, serverConnected, connectionStatus }) {
  const isDemo = mode === 'demo';
  const status = isDemo ? 'Demo mode' : connectionStatus === 'disconnected' ? 'Server unavailable' : !serverConnected ? 'Connecting' :
    deviceConnected ? 'Sensor connected' : 'Awaiting sensor';

  return (
    <header className="app-header">
      <div className="header-content">
        <div className="brand"><Icon name="egg" /> Hatchmosphere<span className="brand-dot">.</span></div>
        <div className="header-actions">
          <span className={`connection-status ${isDemo || deviceConnected ? 'status-ready' : ''}`}>
            <span className="status-dot" />{status}
          </span>
          <button type="button" className="secondary-button" onClick={() => onModeChange(isDemo ? 'hardware' : 'demo')} disabled={isHatching}>
            {isDemo ? 'Use hardware' : 'Try demo'}
          </button>
        </div>
      </div>
    </header>
  );
}
