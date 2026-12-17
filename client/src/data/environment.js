export const initialDemoReading = {
  light: 512,
  temperature: 22,
  humidity: 55,
  interactionCount: 0,
};

export const sensorDefinitions = [
  { key: 'light', label: 'Light', icon: 'sun', unit: '/ 1023', minimum: 0, maximum: 1023, step: 1 },
  { key: 'temperature', label: 'Temperature', icon: 'thermometer', unit: '°C', minimum: 0, maximum: 50, step: 0.5 },
  { key: 'humidity', label: 'Humidity', icon: 'droplets', unit: '%', minimum: 0, maximum: 100, step: 1 },
  { key: 'interactionCount', label: 'Interactions', icon: 'hand', unit: '', minimum: 0, maximum: 100, step: 1 },
];

export const creatureTypes = {
  Shadow: { icon: 'moon', description: 'Something shy is stirring in the dark.' },
  Moon: { icon: 'moon', description: 'A little lunar creature is dreaming inside.' },
  Solar: { icon: 'sun', description: 'This egg has been soaking up the sunshine.' },
  Bloom: { icon: 'flower', description: 'Something lovely is about to bloom.' },
  Aquatic: { icon: 'droplets', description: 'This egg feels right at home in the mist.' },
  Ember: { icon: 'flame', description: 'A rather fiery little creature is warming up.' },
  Nature: { icon: 'sprout', description: 'Balanced conditions suit this little sprout.' },
  Unknown: { icon: 'egg', description: 'Waiting for a reading to see what is inside.' },
};

export function formatTime(timestamp) {
  if (!timestamp) return 'Not yet';
  return new Date(timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
}
