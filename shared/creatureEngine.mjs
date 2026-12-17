import { retrieveKnowledge, extractSourceNames } from './knowledgeService.mjs';
import { creatureDescriptions } from './creatureDescriptions.mjs';

// Creature templates
// Each entry defines one creature type. Search terms retain the original lore weights.
// The creature name, ability, and evolution hint are chosen randomly
// from the arrays to add variety between hatches.
const creatureTemplates = {
  Shadow: {
    ledR: 75,
    ledG: 0,
    ledB: 130,
    rarityOptions: ['Uncommon', 'Rare', 'Ultra Rare'],
    names: ['Umbrix', 'Noctara', 'Veilshroud', 'Dimspire', 'Eclipsian'],
    abilitySearchTerms: [
      'Shadow Step: instantly teleports to the nearest dark zone',
      'Void Cloak: becomes invisible in low light for up to 30 seconds',
      'Nightmare Veil: induces sleep in nearby creatures',
    ],
    evolutionSearchTerms: [
      'Expose to total darkness for 12 hours to evolve into Abyssian.',
      'Feed moonlight-infused crystals to unlock the Phantom form.',
    ],
  },
  Moon: {
    ledR: 176,
    ledG: 196,
    ledB: 222,
    rarityOptions: ['Common', 'Uncommon', 'Rare'],
    names: ['Lunaris', 'Crescenta', 'Moonwhisper', 'Silvael', 'Tidecaller'],
    abilitySearchTerms: [
      'Moonbeam: fires a beam of concentrated moonlight',
      'Tidal Pull: manipulates small objects with gravitational force',
      'Dream Weave: projects calming visions into nearby minds',
    ],
    evolutionSearchTerms: [
      'Wait for the next full moon to trigger the Selene evolution.',
      'Bond rating must reach 75% for the Celestial unlock.',
    ],
  },
  Solar: {
    ledR: 255,
    ledG: 215,
    ledB: 0,
    rarityOptions: ['Rare', 'Ultra Rare', 'Legendary'],
    names: ['Solanthra', 'Radivex', 'Dawnspire', 'Lumiros', 'Heliovar'],
    abilitySearchTerms: [
      'Solar Flare: releases a burst of blinding energy',
      'Photon Charge: absorbs light to restore stamina',
      'Sunbeam Lance: a precise, high-accuracy beam attack',
    ],
    evolutionSearchTerms: [
      'Achieve 100% solar exposure for 3 days to evolve into Stellarion.',
      'A Solar Stone is required for the Celestial Ember evolution.',
    ],
  },
  Bloom: {
    ledR: 127,
    ledG: 252,
    ledB: 0,
    rarityOptions: ['Common', 'Uncommon', 'Rare'],
    names: ['Florvex', 'Petalara', 'Bloomsprite', 'Verdania', 'Blossom'],
    abilitySearchTerms: [
      'Petal Storm: launches a flurry of razor-sharp petals',
      'Root Grasp: immobilises enemies with fast-growing roots',
      'Photosynthetic Heal: slowly regenerates health in sunlight',
    ],
    evolutionSearchTerms: [
      'Water daily and keep in sunlight to unlock the Arborian form.',
      'Feed rare pollen to evolve into the Ancient Grove variant.',
    ],
  },
  Aquatic: {
    ledR: 0,
    ledG: 191,
    ledB: 255,
    rarityOptions: ['Common', 'Uncommon', 'Rare'],
    names: ['Tidalix', 'Mistral', 'Wavecrest', 'Aquara', 'Coralith'],
    abilitySearchTerms: [
      'Tidal Wave: creates a powerful wave that pushes enemies back',
      'Hydro Shield: forms a defensive barrier of pressurised water',
      'Rain Call: summons a localised rain shower',
    ],
    evolutionSearchTerms: [
      'Keep humidity above 80% for 48 hours to trigger the Abyssal form.',
      'Bond with 3 other Aquatic creatures to unlock the Leviathan variant.',
    ],
  },
  Ember: {
    ledR: 255,
    ledG: 69,
    ledB: 0,
    rarityOptions: ['Uncommon', 'Rare', 'Ultra Rare'],
    names: ['Pyraxis', 'Scorchlord', 'Embrix', 'Lavarius', 'Cindris'],
    abilitySearchTerms: [
      'Ember Burst: launches a spread of burning embers',
      'Heat Aura: passively damages enemies standing too close',
      'Magma Skin: reduces physical damage by hardening its outer layer',
    ],
    evolutionSearchTerms: [
      'Raise temperature above 35°C for 6 hours to unlock the Inferno form.',
      'Combine with a Lava Crystal to evolve into Volcarius.',
    ],
  },
  Nature: {
    ledR: 34,
    ledG: 139,
    ledB: 34,
    rarityOptions: ['Common', 'Uncommon', 'Rare'],
    names: ['Mossworth', 'Fernix', 'Grovekin', 'Wildara', 'Brambleclaw'],
    abilitySearchTerms: [
      'Vine Whip: a fast, flexible attack using conjured vines',
      'Camouflage: blends into natural environments to become undetectable',
      "Nature's Pulse: heals all nearby allies over time",
    ],
    evolutionSearchTerms: [
      'Spend 24 hours outdoors to unlock the Ancient Nature form.',
      'Achieve harmony with all biome types to access the World Tree variant.',
    ],
  },
};

// Determine which creature type fits the current sensor reading.
// Priority order: Shadow > Ember > Aquatic > Solar > Bloom > Moon > Nature
export function determineCreatureType(reading) {
  const { light, temperature, humidity } = reading;

  if (light < 200) return 'Shadow';
  if (temperature > 30) return 'Ember';
  if (humidity > 70) return 'Aquatic';
  if (light > 800) return 'Solar';
  if (light > 600) return 'Bloom';
  if (light < 400) return 'Moon';
  return 'Nature';
}

// Determine rarity based on sensor extremeness and interactions.
// Calculate a rarity percentage (0-100), add randomness, then map to available tiers.
function determineRarity(reading, template) {
  const { light, temperature, humidity, interactionCount } = reading;
  
  let rarityScore = 0; // 0-100
  
  // Extreme light conditions
  if (light < 100 || light > 900) rarityScore += 25;
  
  // Extreme temperature
  if (temperature > 35 || temperature < 5) rarityScore += 25;
  
  // Extreme humidity
  if (humidity > 85 || humidity < 15) rarityScore += 25;
  
  // Interactions during incubation
  if (interactionCount > 10) rarityScore += 15;
  else if (interactionCount > 5) rarityScore += 8;
  
  // Add randomness (±12%)
  rarityScore += (Math.random() - 0.5) * 24;
  rarityScore = Math.max(0, Math.min(100, rarityScore)); // Clamp 0-100
  
  // Map score to available rarity tiers
  // Assumes rarityOptions are ordered from lowest to highest rarity
  const rarities = template.rarityOptions;
  
  if (rarityScore < 25) return rarities[0];
  if (rarityScore < 50) return rarities[Math.min(1, rarities.length - 1)];
  if (rarityScore < 75) return rarities[Math.min(2, rarities.length - 1)];
  return rarities[rarities.length - 1];
}

// Build a personality string.
// High interaction count during incubation makes creatures more social.
function determinePersonality(interactionCount, type) {
  const basePersonalities = {
    Shadow: 'mysterious and cautious',
    Moon: 'calm and introspective',
    Solar: 'energetic and bold',
    Bloom: 'nurturing and gentle',
    Aquatic: 'peaceful and fluid',
    Ember: 'fierce and passionate',
    Nature: 'curious and adaptable',
  };

  const basePersonality = basePersonalities[type] || 'curious';
  const description = basePersonality.charAt(0).toUpperCase() + basePersonality.slice(1);

  if (interactionCount > 50) {
    return `${description}. It loves playing with its favourite people. All that attention as an egg paid off!`;
  }
  if (interactionCount > 25) {
    return `${description}. It is quick to make friends thanks to all those visits as an egg.`;
  }
  return description + '.';
}

// Build a short explanation of why the egg hatched this way.
function buildHatchingReason(reading, type) {
  const { light, temperature, humidity, interactionCount } = reading;
  const descriptions = {
    Shadow: `The low light (${light}/1023) made the egg feel right at home in the dark.`,
    Ember: `The warmth (${temperature}°C) was just right for a fiery little creature.`,
    Aquatic: `The humidity (${humidity}%) made for a lovely misty home.`,
    Solar: `The intense light (${light}/1023) gave the egg a burst of solar energy.`,
    Bloom: `The bright light (${light}/1023) helped it bloom.`,
    Moon: `The dim light (${light}/1023) suited a lunar hatch.`,
    Nature: 'The egg grew in a nicely balanced environment.',
  };
  const reason = descriptions[type];
  if (interactionCount > 5) {
    return `${reason} All ${interactionCount} interactions also helped shape its personality.`;
  }
  return reason;
}

// Extract meaningful keywords from knowledge snippets.
// Filters out common stop words to find actual meaningful terms.
function extractKeywordsFromKnowledge(snippets) {
  const stopWords = new Set([
    'the', 'a', 'an', 'and', 'or', 'but', 'in', 'on', 'at', 'to', 'for', 'of', 'with', 'by',
    'from', 'up', 'about', 'into', 'through', 'during', 'is', 'are', 'was', 'were', 'be',
    'been', 'being', 'have', 'has', 'had', 'do', 'does', 'did', 'will', 'would', 'could',
    'should', 'may', 'might', 'can', 'that', 'this', 'it', 'as', 'if', 'than',
  ]);

  const keywordCounts = {};
  
  snippets.forEach((snippet) => {
    // Split on whitespace and punctuation, convert to lowercase
    const words = snippet.content.toLowerCase().split(/[\s\-.,!?;:()]+/).filter(Boolean);
    
    words.forEach((word) => {
      // Only keep words >= 4 chars and not in stop words
      if (word.length >= 4 && !stopWords.has(word)) {
        keywordCounts[word] = (keywordCounts[word] || 0) + 1;
      }
    });
  });

  return keywordCounts;
}

// Score an ability or evolution hint based on
// how well it matches the extracted knowledge keywords.
function scoreTraitAgainstKnowledge(trait, keywords) {
  const traitLower = trait.toLowerCase();
  let score = 1; // Base score
  
  Object.entries(keywords).forEach(([keyword, count]) => {
    // Direct word match or substring match (for compound traits)
    if (traitLower.includes(keyword)) {
      score += count * 2; // Weight direct matches heavily
    }
  });

  return score;
}

// Select a trait using weighted random selection based on knowledge.
function selectTraitFromKnowledge(traitOptions, keywords) {
  if (!traitOptions || traitOptions.length === 0) return -1;
  
  // Score each option
  const scores = traitOptions.map((trait) => scoreTraitAgainstKnowledge(trait, keywords));
  
  // Weighted random selection
  const totalScore = scores.reduce((total, score) => total + score, 0);
  let remainingWeight = Math.random() * totalScore;
  
  for (let optionIndex = 0; optionIndex < traitOptions.length; optionIndex++) {
    remainingWeight -= scores[optionIndex];
    if (remainingWeight <= 0) {
      return optionIndex;
    }
  }
  
  // Fallback (shouldn't reach here)
  return Math.floor(Math.random() * traitOptions.length);
}

function determineLedEffect(rarity) {
  const highRarities = ['Rare', 'Ultra Rare', 'Legendary', 'Mythic'];
  return highRarities.includes(rarity) ? 'pulse' : 'solid';
}

// Main export: generates a full creature from a sensor reading.
export async function generateCreature(reading) {
  const type = determineCreatureType(reading);
  const template = creatureTemplates[type];

  // Retrieve local lore to weight the creature traits.
  const knowledgeSnippets = retrieveKnowledge(type);
  const sourcesUsed = extractSourceNames(knowledgeSnippets);

  // Extract keywords from knowledge to inform trait selection
  const keywords = extractKeywordsFromKnowledge(knowledgeSnippets);

  // Determine rarity first (needed for LED effect)
  const rarity = determineRarity(reading, template);

  // Pick name (always random, not influenced by knowledge)
  const name = template.names[Math.floor(Math.random() * template.names.length)];
  
  // Pick ability using knowledge-informed weighted selection
  const abilityIndex = selectTraitFromKnowledge(template.abilitySearchTerms, keywords);
  const ability = creatureDescriptions[type].abilities[abilityIndex];
  
  // Pick evolution hint using knowledge-informed weighted selection
  const evolutionIndex = selectTraitFromKnowledge(template.evolutionSearchTerms, keywords);
  const evolutionHint = creatureDescriptions[type].evolutionHints[evolutionIndex];

  return {
    name,
    type,
    rarity,
    personality: determinePersonality(reading.interactionCount, type),
    habitat: creatureDescriptions[type].habitat,
    ability,
    evolutionHint,
    hatchingReason: buildHatchingReason(reading, type),
    sourcesUsed,
    // LED RGB values for device
    r: template.ledR,
    g: template.ledG,
    b: template.ledB,
    ledEffect: determineLedEffect(rarity),
    // Metadata
    hatchedAt: new Date().toISOString(),
    environmentSnapshot: { ...reading },
  };
}


