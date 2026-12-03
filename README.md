# LEAD — Smart Mobility for Indonesia

LEAD is a responsive mobility-planning prototype for exploring Indonesian cities, finding nearby places, and planning journeys. It is built with Vite, vanilla JavaScript, and Leaflet, and can be deployed as a static site on Vercel.

**Live demo:** [lead-smart-mobility.vercel.app](https://lead-smart-mobility.vercel.app/)

## Features

- Interactive OpenStreetMap maps with browser geolocation, map markers, and city-scoped place results.
- City guides for 14 Indonesian cities, each with a live local clock and its WIB, WITA, or WIT time zone.
- Expanded nearby discovery across 60+ searchable categories, with up to 50 diverse OpenStreetMap results per city and distance/opening-hours filters.
- A conversational travel assistant that searches real OpenStreetMap places, supports follow-up refinements, and offers map, save, and list actions.
- Assistant replies in English, Indonesian, several Indonesian regional languages, and Arabic (including Egyptian, Levantine, and Gulf dialect options).
- Route alternatives from OSRM, with selectable map previews and Open-Meteo forecast comparisons sampled along road routes.
- A map-first home screen with destination search, current-location controls, live GPS follow mode, OSRM turn guidance, voice prompts, and automatic route recalculation when the GPS position strays from the selected road route.
- Place search and geocoding through Photon and Nominatim; road routes through OSRM. Estimated straight-line routes are clearly distinguished from routed directions.
- Localized journey timestamps and approximate route-weather forecasts from Open-Meteo. Forecasts sample three points per route and are not road-sensor alerts.
- Vehicle profiles, saved places, and journey history stored in the browser.
- Premium demo screens for Friends, Dates, and custom shared lists, weekly streaks, points, and shareable list snapshots.
- A white-and-red visual theme, responsive layouts, and mobile bottom navigation.
- English and Bahasa Indonesia app interface, plus assistant-specific language and dialect selection.
- Optional model-backed assistant responses and request interpretation through a Vercel Function. Place and route data are still retrieved from their respective providers.
- Optional browser speech recognition and speech output, using the assistant's selected language where supported by the browser.

## Quick start

### Requirements

- Node.js `20.19+` or `22.12+`
- npm (included with Node.js)

### Install and run

```bash
npm ci
npm run dev
```

Open the local URL printed by Vite (by default, `http://127.0.0.1:5173/`).

On Windows PowerShell, use the `.cmd` npm entry point if script execution is restricted:

```powershell
npm.cmd ci
npm.cmd run dev
```

### Production build

```bash
npm run build
npm run preview
```

The optimized static site is generated in `dist/`.

## Deploy to Vercel

1. Push this repository to GitHub.
2. In Vercel, choose **Add New → Project** and import the repository.
3. Use the project root as the **Root Directory**.
4. Confirm these build settings:

   | Setting | Value |
   | --- | --- |
   | Framework Preset | Vite |
   | Install Command | `npm ci` |
   | Build Command | `npm run build` |
   | Output Directory | `dist` |

5. To enable open-ended, model-backed assistant responses and request interpretation, add `OPENAI_API_KEY` in the Vercel project settings. `OPENAI_MODEL` is optional and defaults to `gpt-4o-mini`. Without the key, local intent handling and real place search remain available, but general-purpose model answers are not.
6. Select **Deploy**.

Vercel can also detect these settings automatically from the `package.json` scripts.

## Project structure

```text
.
├── index.html                 # App shell and screens
├── public/
│   ├── i18n-global.js         # English/Indonesian translations
│   ├── lead-app.js            # App state, navigation, map, and demo behavior
│   ├── lead-assistant.js      # Assistant search, conversational context, and route selection
│   └── service-worker.js      # Offline asset caching
├── api/
│   └── assistant.js           # Optional server-side model integration
├── src/
│   ├── main.js                # Vite entry point and script bootstrap
│   └── style.css              # Responsive application styles
├── package.json
└── package-lock.json
```

## Data, privacy, and prototype limitations

- Demo profile data, vehicles, saved places, language preference, and journey history are stored in this browser's `localStorage`. The optional Vercel assistant function sends configured model requests server-side; its API key is never needed in client code.
- Shared lists are also local to this browser. Invite links contain a snapshot that recipients can import as a separate copy; later edits do not sync. Links should be shared only with people you choose.
- Weekly visits are manual, self-reported demo check-ins. They are not verified by GPS or by another list member. Streaks and points are stored locally.
- Sign-in, registration, and Premium access are demonstrations. Premium pricing, billing, and payments are not connected; do not enter real passwords or sensitive information. Without `OPENAI_API_KEY`, the assistant uses local intent handling rather than a general-purpose AI model.
- When configured, assistant messages and limited conversation context are sent to OpenAI by the Vercel Function to generate answers or interpret requests. Do not send sensitive information.
- Place search, geocoding, routing, weather, and map tiles use public Photon, Nominatim, OSRM, Open-Meteo, and OpenStreetMap services. Availability, coverage, and freshness are not guaranteed; public endpoints may impose usage limits. Use properly provisioned services for production traffic.
- Place characteristics such as interior colors, quietness, Wi-Fi quality, prices, or crowd levels may not be represented in map data. The assistant marks unsupported characteristics as unverified rather than treating them as facts. Place photos, ratings, and prices appear only when data is available.
- The assistant has a curated answer for the university/Kopi Kenangan mall clue: Malang Town Square (MATOS). This is app-provided knowledge, not independent map verification.
- OSRM may return only one route. It provides road geometry and estimated steps, but not live traffic or verified toll, safety, or road-condition data; these are shown as unavailable rather than guessed. The app compares only routes actually returned by the provider.
- Live navigation and off-route recalculation require browser location permission, an internet connection, and the app to remain open. GPS quality varies by device and environment; voice guidance depends on browser speech support. Route-weather comparisons sample three forecast points during the estimated trip and cannot guarantee a rain-free route.
- Map tiles require an internet connection and include OpenStreetMap attribution. Location and microphone features require browser permission; browser support varies.
- Route weather checks may miss local conditions; they are informational only, not safety warnings. Follow local road signs and verify forecasts independently.
- Curated city-guide entries are examples. OpenStreetMap opening hours can be missing or incomplete, and unknown hours are labeled rather than treated as open.

## Technology and attribution

- [Vite](https://vite.dev/) for development and production builds.
- [Leaflet](https://leafletjs.com/) for interactive maps.
- [OpenStreetMap](https://www.openstreetmap.org/copyright) for map data and public mapping services.
- [Font Awesome Free](https://fontawesome.com/) for icons.

## License

No license is currently specified. All rights are reserved unless the project owner adds a license.
