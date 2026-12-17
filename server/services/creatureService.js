// The browser demo and hardware server use the same creature engine.
async function generateCreature(reading) {
  const engine = await import('../../shared/creatureEngine.mjs');
  return engine.generateCreature(reading);
}

module.exports = { generateCreature };
