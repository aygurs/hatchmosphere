# Hatching rules

## What decides the creature?

The egg responds to the environment at the moment you hatch it. The first matching rule wins:

| Condition | Type |
|---|---|
| Light below 200 | Shadow |
| Temperature above 30°C | Ember |
| Humidity above 70% | Aquatic |
| Light above 800 | Solar |
| Light above 600 | Bloom |
| Light below 400 | Moon |
| Otherwise | Nature |

Light is the raw reading from the LDR on a scale from 0 to 1023, not a lux measurement.

## Rarity

Eggs that see unusual conditions may produce rarer creatures. Each extreme condition adds 25 points to the rarity score:

- Light below 100 or above 900.
- Temperature below 5°C or above 35°C.
- Humidity below 15% or above 85%.

More than 10 interactions add 15 points, or more than 5 interactions add 8 points. A random adjustment of up to 12 points in either direction makes every hatch a little different. Scores are limited to the range 0 to 100. Each type has its own available rarity tiers.

## Personality

The creature's type gives it a natural personality. After more than 25 interactions, it becomes noticeably friendlier. More than 50 interactions bring out an especially playful side.

## Creature lore

The local knowledge entries help choose abilities and evolution hints through weighted random selection. Hatching still uses the same rules even when you're experimenting in demo mode.
