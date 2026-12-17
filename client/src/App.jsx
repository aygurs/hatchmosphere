import React, { useEffect, useRef, useState } from 'react';
import Header from './components/Header.jsx';
import SensorPanel from './components/SensorPanel.jsx';
import EggPanel from './components/EggPanel.jsx';
import CreatureCard from './components/CreatureCard.jsx';
import HatchHistory from './components/HatchHistory.jsx';
import useHardware from './hooks/useHardware.js';
import { initialDemoReading, formatTime } from './data/environment.js';
import { hatchEgg, startHatch, setLED } from './services/api.js';
import { generateCreature } from '../../shared/creatureEngine.mjs';

const hatchDuration = 3000;
const modeStorageKey = 'hatchmosphere-mode';

function getInitialMode() {
  try {
    return localStorage.getItem(modeStorageKey) === 'demo' ? 'demo' : 'hardware';
  } catch {
    return 'hardware';
  }
}

export default function App() {
  const [mode, setMode] = useState(getInitialMode);
  const [startupFallback, setStartupFallback] = useState(false);
  const initialConnection = useRef(mode === 'hardware');
  const [demoReading, setDemoReading] = useState({ ...initialDemoReading });
  const [demoHistory, setDemoHistory] = useState([]);
  const [demoCreature, setDemoCreature] = useState(null);
  const [hardwareCreature, setHardwareCreature] = useState(null);
  const [isHatching, setIsHatching] = useState(false);
  const [error, setError] = useState(null);
  const isDemo = mode === 'demo';
  const hardware = useHardware(!isDemo);

  useEffect(() => {
    if (mode !== 'hardware' || !initialConnection.current) return;

    if (hardware.status === 'connected') {
      initialConnection.current = false;
    } else if (hardware.status === 'disconnected') {
      initialConnection.current = false;
      setStartupFallback(true);
      setMode('demo');
    }
  }, [mode, hardware.status]);

  useEffect(() => {
    try {
      localStorage.setItem(modeStorageKey, mode);
    } catch {
      // Mode switching still works if browser storage is unavailable.
    }
  }, [mode]);

  const reading = isDemo ? demoReading : hardware.reading;
  const history = isDemo ? demoHistory : hardware.history;
  const creature = isDemo ? demoCreature : hardwareCreature;
  const canHatch = isDemo || (hardware.serverConnected && Boolean(reading));

  function handleModeChange(nextMode) {
    if (isHatching) return;
    initialConnection.current = false;
    setStartupFallback(false);
    setError(null);
    if (nextMode === 'hardware') hardware.reconnect();
    setMode(nextMode);
  }

  function handleSensorChange(sensorKey, value) {
    setDemoReading((previousReading) => ({ ...previousReading, [sensorKey]: value }));
  }

  async function handleHatch() {
    if (isHatching || !canHatch) return;
    setIsHatching(true);
    setError(null);
    const readingAtClick = { ...reading };
    // The backend connection flag is UI metadata, not part of the sensor snapshot.
    delete readingAtClick.deviceConnected;
    if (isDemo) readingAtClick.timestamp = new Date().toISOString();

    const setCreature = isDemo ? setDemoCreature : setHardwareCreature;
    const setHistory = isDemo ? setDemoHistory : hardware.setHistory;
    setCreature(null);

    try {
      if (!isDemo) await startHatch();
      await new Promise((resolve) => setTimeout(resolve, hatchDuration));

      // Demo never uses the HTTP API or changes the physical LED.
      const nextCreature = isDemo
        ? await generateCreature(readingAtClick)
        : (await hatchEgg(readingAtClick)).creature;

      setCreature(nextCreature);
      setHistory((previousHistory) => [nextCreature, ...previousHistory]);
    } catch {
      setError('Something went wrong while hatching. Give it another try.');
    } finally {
      setIsHatching(false);
    }
  }

  async function handleSelectCreature(selectedCreature) {
    if (isHatching) return;
    setError(null);
    if (isDemo) {
      setDemoCreature(selectedCreature);
      return;
    }

    setHardwareCreature(selectedCreature);
    try {
      await setLED(selectedCreature.r, selectedCreature.g, selectedCreature.b, selectedCreature.ledEffect, selectedCreature.name);
    } catch {
      setError('Could not update the device LED. Try selecting the creature again.');
    }
  }

  return (
    <>
      <Header mode={mode} onModeChange={handleModeChange} isHatching={isHatching}
        connectionStatus={hardware.status} serverConnected={hardware.serverConnected} deviceConnected={hardware.serverConnected && hardware.reading?.deviceConnected} />
      <main className="app-container">
        <div className="page-heading">
          <div><h1>Incubator</h1><p>Discover what grows in your environment.</p></div>
          <span className="reading-time">{isDemo ? 'Simulated readings' : hardware.serverConnected && reading?.deviceConnected
            ? `Last reading · ${formatTime(reading.timestamp)}` : hardware.serverConnected ? 'Using last or default readings' : hardware.status === 'disconnected' ? 'Polling paused' : 'Connecting to server'}</span>
        </div>

        {startupFallback && isDemo && (
          <div className="notice" role="status">Couldn't reach the server, so you're in demo mode. Start the backend and select Use hardware whenever you're ready.</div>
        )}
        {!isDemo && hardware.status === 'disconnected' && (
          <div className="notice connection-notice">
            <p role="status">Server disconnected. Sensor polling is paused. Start the backend and reconnect, or switch to demo mode.</p>
            <button type="button" className="secondary-button" onClick={hardware.reconnect} disabled={isHatching}>Reconnect</button>
          </div>
        )}
        {error && <div className="notice error-notice" role="alert">{error}</div>}

        <SensorPanel reading={reading} isDemo={isDemo} isHatching={isHatching}
          onChange={handleSensorChange} onReset={() => setDemoReading({ ...initialDemoReading })} />
        <div className="incubator-layout">
          <EggPanel reading={reading} isHatching={isHatching} onHatch={handleHatch} canHatch={canHatch} />
          <CreatureCard creature={creature} isHatching={isHatching} />
        </div>
        <HatchHistory creatures={history} onCreatureClick={handleSelectCreature}
          selectedCreature={creature} isHatching={isHatching} />
      </main>
    </>
  );
}
