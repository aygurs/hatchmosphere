import React from 'react';

// Small, consistent line icons. All decorative icons share the same stroke style.
const iconPaths = {
  egg: <path d="M20 14c0 4.4-3.6 8-8 8s-8-3.6-8-8C4 9 8 2 12 2s8 7 8 12Z" />,
  sun: <><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4m0-14.2-1.4 1.4M6.3 17.7l-1.4 1.4"/></>,
  thermometer: <><path d="M9 14V5a3 3 0 0 1 6 0v9a5 5 0 1 1-6 0Z"/><path d="M12 10v7"/></>,
  droplets: <><path d="M12 3C9 7 5 11 5 15a7 7 0 0 0 14 0c0-4-4-8-7-12Z"/><path d="M9 15a3 3 0 0 0 3 3"/></>,
  hand: <><path d="M8 13V5a2 2 0 0 1 4 0v5-2a2 2 0 0 1 4 0v3a2 2 0 0 1 4 0v4c0 4-3 7-7 7-3 0-5-2-7-5l-2-3a2 2 0 0 1 3-2l1 1Z"/></>,
  sprout: <><path d="M12 22v-9M12 15C6 15 3 11 3 5c6 0 9 3 9 10Zm0-3c0-6 3-9 9-9 0 6-3 9-9 9Z"/><path d="M5 22h14"/></>,
  moon: <path d="M20 15.5A9 9 0 0 1 8.5 4 9 9 0 1 0 20 15.5Z"/>,
  flame: <path d="M12 2c2 5-2 6 2 10 1-2 2-3 3-4 3 4 4 7 2 10a8 8 0 0 1-14-1c-2-5 2-8 4-10 0 4 2 4 3 6 1-3 0-7 0-11Z"/>,
  flower: <><circle cx="12" cy="12" r="2"/><path d="M12 10c-7-1-6-8-1-8 4 0 5 4 3 8 5-5 10 0 6 4-2 2-5 1-6 0 3 6-3 10-6 5-1-2 0-4 2-5-6 3-10-3-6-6 2-2 5 0 6 2Z"/></>,
  arrow: <><path d="M4 12h16m-6-6 6 6-6 6"/></>,
  info: <><circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-8h.01"/></>,
  chevron: <path d="m6 9 6 6 6-6"/>,
  reset: <><path d="M3 12a9 9 0 1 1 3 7M3 5v7h7"/></>,
};

export default function Icon({ name, className = '' }) {
  return (
    <svg className={`icon ${className}`} viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {iconPaths[name] || iconPaths.egg}
    </svg>
  );
}
