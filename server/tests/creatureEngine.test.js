const { test } = require('node:test');
const assert = require('node:assert/strict');

const enginePromise = import('../../shared/creatureEngine.mjs');
const defaultReading = { light: 512, temperature: 22, humidity: 55, interactionCount: 0 };

test('creature type thresholds and priority match the original hatch rules', async () => {
  const { determineCreatureType } = await enginePromise;
  const examples = [
    [{ light: 199, temperature: 40, humidity: 90 }, 'Shadow'],
    [{ light: 200, temperature: 31, humidity: 90 }, 'Ember'],
    [{ light: 900, humidity: 71 }, 'Aquatic'],
    [{ light: 801 }, 'Solar'],
    [{ light: 800 }, 'Bloom'],
    [{ light: 601 }, 'Bloom'],
    [{ light: 600 }, 'Nature'],
    [{ light: 400 }, 'Nature'],
    [{ light: 399 }, 'Moon'],
    [{ light: 200 }, 'Moon'],
    [{ temperature: 30, humidity: 70 }, 'Nature'],
  ];
  for (const [changes, expectedType] of examples) {
    assert.equal(determineCreatureType({ ...defaultReading, ...changes }), expectedType);
  }
});

test('generated profiles retain their sensor snapshot, lore, LED and rarity', async () => {
  const { generateCreature } = await enginePromise;
  const originalRandom = Math.random;
  try {
    Math.random = () => 0.5;
    const common = await generateCreature(defaultReading);
    assert.equal(common.type, 'Nature');
    assert.equal(common.rarity, 'Common');
    assert.deepEqual([common.r, common.g, common.b, common.ledEffect], [34, 139, 34, 'solid']);
    assert.deepEqual(common.environmentSnapshot, defaultReading);
    assert.notEqual(common.environmentSnapshot, defaultReading);
    assert.ok(common.ability && common.habitat && common.evolutionHint && common.sourcesUsed.length);
    const rare = await generateCreature({ light: 950, temperature: 1, humidity: 10, interactionCount: 11 });
    assert.equal(rare.type, 'Solar');
    assert.equal(rare.rarity, 'Legendary');
    assert.deepEqual([rare.r, rare.g, rare.b, rare.ledEffect], [255, 215, 0, 'pulse']);
  } finally {
    Math.random = originalRandom;
  }
});

test('the server adapter calls the same shared generator', async () => {
  const serverEngine = require('../services/creatureService');
  const { generateCreature } = await enginePromise;
  const originalRandom = Math.random;
  try {
    Math.random = () => 0.5;
    const browserResult = await generateCreature(defaultReading);
    const serverResult = await serverEngine.generateCreature(defaultReading);
    delete browserResult.hatchedAt;
    delete serverResult.hatchedAt;
    assert.deepEqual(browserResult, serverResult);
  } finally {
    Math.random = originalRandom;
  }
});
