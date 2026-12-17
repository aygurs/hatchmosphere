<p align="center">
  <img src="client/public/favicon.svg" width="100" alt="Hatchmosphere logo" />
</p>

<h1 align="center">Hatchmosphere</h1>

<p align="center">
  <strong>An IoT-powered creature hatchery shaped by the world around you.</strong>
</p>

<p align="center">
  Explore how light, temperature, humidity and interactions influence the creatures you discover.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-1A2724?style=flat-square&logo=react&logoColor=61DAFB" alt="React" />
  <img src="https://img.shields.io/badge/Vite-1A2724?style=flat-square&logo=vite&logoColor=646CFF" alt="Vite" />
  <img src="https://img.shields.io/badge/JavaScript-1A2724?style=flat-square&logo=javascript&logoColor=F7DF1E" alt="JavaScript" />
  <img src="https://img.shields.io/badge/Node.js-1A2724?style=flat-square&logo=nodedotjs&logoColor=83CD29" alt="Node.js" />
  <img src="https://img.shields.io/badge/C++-1A2724?style=flat-square&logo=cplusplus&logoColor=90B5E0" alt="C++" />
  <img src="https://img.shields.io/badge/ESP8266-1A2724?style=flat-square&logo=espressif&logoColor=E7352C" alt="ESP8266" />
  <img src="https://img.shields.io/badge/PlatformIO-1A2724?style=flat-square&logo=platformio&logoColor=F5822A" alt="PlatformIO" />
</p>

<p align="center">
  <a href="https://aygurs.github.io/hatchmosphere/">
    <img src="https://img.shields.io/badge/Explore%20the%20live%20demo-A9D58C?style=for-the-badge&logo=github&logoColor=16241A" alt="Explore the live demo" />
  </a>
</p>

<p align="center">
  <a href="#features">Features</a> ·
  <a href="#how-it-works">How it works</a> ·
  <a href="#getting-started">Getting started</a> ·
  <a href="#hardware">Hardware</a> ·
  <a href="#development">Development</a>
</p>

---

Hatchmosphere combines embedded hardware with procedural creature generation.
Real-world sensor readings shape each creature's type, rarity, personality and
abilities, while a physical RGB LED brings the hatching experience to life.

Don't have the hardware? Try demo mode to experiment with different
environmental conditions directly in your browser.

## Features

- Seven creature types, with different names, abilities and rarities.
- Live environment readings from an ESP8266.
- Animated egg with a colour palette that changes with its type.
- Three-second hatching sequence with an accompanying physical LED effect.
- Creature lore that influences weighted ability and evolution hint selection.
- Session history. Select a previous creature to see its profile and change the physical egg's LED.
- Independent, browser-only demo mode with adjustable sensor readings and its own session history.

Evolution hints describe possible forms in the creature lore. Actual evolution, inventory and persistent bond tracking aren't implemented yet.

## Getting started

Install Node.js 18 or later. For the physical device, install the PlatformIO extension in VS Code.

### Run the web app

From the project root:

```bash
cd client
npm install
npm run dev
```

Open http://localhost:5173. If the backend is unavailable at startup, the app automatically switches to demo mode. You can also select **Try demo** at any time. Demo mode doesn't need the server, a device or an account. The browser remembers the selected mode across refreshes, but its hatch history resets when the page reloads.

### Connect the hardware

Start the backend in a separate terminal:

```bash
cd server
npm install
npm run dev
```

The server runs at http://localhost:3000. Alternatively, use `npm start`. The Vite development server proxies API requests automatically. Select **Use hardware** in the app to switch from demo mode. If the server disconnects while you are using hardware mode, polling pauses until you select **Reconnect**.

1. Copy `src/config.h.example` to `src/config.h`.
2. Fill in your Wi-Fi credentials, computer's local network IP address and the server port (3000).
3. Connect the ESP8266 to the same network as your computer.
4. Open the project in PlatformIO, connect the device via USB and upload the firmware (`pio run --target upload`).
5. Open the serial monitor (`pio device monitor`) to see sensor readings and LED commands.

Keep your local `config.h` out of Git.

## Hardware

| Component | Pin | Wiring |
|---|---|---|
| ESP8266 NodeMCU v2 | N/A | 3.3V logic |
| Common-anode RGB LED | D7, D6, D5 | 220Ω resistor per colour; common pin to 3.3V |
| LDR | A0 | Voltage divider with a 10kΩ resistor to ground |
| DHT11 or DHT22 | D2 | Data pin with 10kΩ pull-up if the module doesn't have one |
| Push button | D1 (GPIO 5) | External 10kΩ pull-up, other button leg to ground |

```text
RGB LED:
R ──[220Ω]── D7 (GPIO 13)
G ──[220Ω]── D6 (GPIO 12)
B ──[220Ω]── D5 (GPIO 14)
Common ───── 3.3V

Light sensor:
3.3V ──[LDR]── A0 ──[10kΩ]── GND

Button:
3.3V ──[10kΩ]── D1 ──[Button]── GND

DHT sensor:
VCC ── 3.3V
DATA ─ D2 (10kΩ pull-up to 3.3V if needed)
GND ── GND
```

The firmware defaults to DHT11. If using a DHT22, update `DHT_TYPE` in `src/main.cpp`.

## How it works

```text
ESP8266 sensors
      │ readings
      ▼
Express server ◄──── React incubator (hardware mode)
      │                    │
      └─────┬──────────────┘
            ▼
    Shared creature engine ◄──── React incubator (demo mode)
            │
            ▼
        Creature profile
            │
            └── Hardware mode only: session history and LED command
```

The first matching condition decides the egg type. Conditions are checked in this order:

| Condition | Creature type |
|---|---|
| Light below 200 | Shadow |
| Temperature above 30°C | Ember |
| Humidity above 70% | Aquatic |
| Light above 800 | Solar |
| Light above 600 | Bloom |
| Light below 400 | Moon |
| Any other conditions | Nature |

Rarity depends on how extreme the readings are, the interaction count and a small random adjustment. Creature names are randomly chosen from type-specific lists. Local knowledge snippets give extra weight to matching abilities and evolution hints. The display descriptions are separate from those search terms, so copy changes don't alter the probabilities.

## Project structure

```text
client/                     React and Vite
  src/components/          Reusable UI components
  src/data/                 Sensor definitions and type presentation
  src/hooks/                Hardware polling and history
  src/services/             API calls
  src/styles/               Shared design tokens and responsive CSS
server/                     Express API and in-memory hardware state
  routes/                   Device and hatch endpoints
  services/                 Shared creature engine adapter
  tests/                    Creature engine tests
shared/                     Creature engine, local lore and display copy
docs/                       Creature worldbuilding and evolution notes
src/                        ESP8266 firmware
platformio.ini              Hardware project configuration
```

## API

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/device-reading` | Accept sensor readings and return the current LED command |
| GET | `/api/latest-reading` | Return latest readings and device connection status |
| GET | `/api/device-command` | Read the current LED colour and effect |
| POST | `/api/hatch-start` | Start the physical hatching LED effect |
| POST | `/api/hatch` | Generate a creature from a snapshot and update the LED |
| GET | `/api/hatched` | Get the hardware session history |
| POST | `/api/set-led` | Change the LED when viewing a creature |
| GET | `/health` | Check the server |

Hardware mode retains history in server memory, so it resets when the server restarts. Demo mode keeps its history in the browser's React state and never calls the hardware endpoints. Both histories stay independent when switching modes.

## Development

Run the engine tests:

```bash
cd server
npm test
```

Build the frontend:

```bash
cd client
npm run build
```

The production frontend includes the browser-only demo. Serving hardware mode in production requires proxying `/api` to the backend on the same origin.

The original application was prototyped with GitHub Copilot, including the initial scaffold, firmware, generation logic and frontend.

## License

See [LICENSE](LICENSE).
