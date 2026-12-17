import React from 'react';

export default function Rarity({ rarity }) {
  return <span className={`rarity rarity-${rarity.toLowerCase().replaceAll(' ', '-')}`}>{rarity}</span>;
}
