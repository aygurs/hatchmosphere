import { useEffect, useState } from 'react';
import { getLatestReading, getHatchedCreatures } from '../services/api.js';

const pollingInterval = 2000;
const connectionTimeout = 5000;

export default function useHardware(enabled) {
  const [reading, setReading] = useState(null);
  const [history, setHistory] = useState([]);
  const [status, setStatus] = useState('idle');
  const [connectionAttempt, setConnectionAttempt] = useState(0);

  function reconnect() {
    setStatus('connecting');
    setConnectionAttempt((previousAttempt) => previousAttempt + 1);
  }

  useEffect(() => {
    if (!enabled) {
      setStatus('idle');
      return undefined;
    }

    let active = true;
    let firstReading = true;
    let nextPoll;
    let requestTimeout;
    const controller = new AbortController();

    setStatus('connecting');

    async function poll() {
      requestTimeout = setTimeout(() => controller.abort(), connectionTimeout);

      try {
        const latestReading = await getLatestReading(controller.signal);
        if (!active) return;

        // Load the session history only after confirming the backend is reachable.
        if (firstReading) {
          const creatures = await getHatchedCreatures(controller.signal);
          if (!active) return;
          setHistory(creatures);
          firstReading = false;
        }

        setReading(latestReading);
        setStatus('connected');
        nextPoll = setTimeout(poll, pollingInterval);
      } catch {
        // No further requests are scheduled after a failure. Reconnect starts a new attempt.
        if (active) setStatus('disconnected');
      } finally {
        clearTimeout(requestTimeout);
      }
    }

    // Deferring the first request allows React's development effect cleanup
    // to cancel a duplicate startup attempt before it reaches the server.
    nextPoll = setTimeout(poll, 0);

    return () => {
      active = false;
      clearTimeout(nextPoll);
      clearTimeout(requestTimeout);
      controller.abort();
    };
  }, [enabled, connectionAttempt]);

  return {
    reading,
    history,
    setHistory,
    status,
    serverConnected: enabled && status === 'connected',
    reconnect,
  };
}
