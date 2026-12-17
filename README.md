# Movie Call Sheet

A mobile-friendly React + Vite + Tailwind CSS application for creating and viewing daily movie production call sheets in chronological order.

## Features

- **Dashboard (`src/pages/DashBoard.jsx`)**:
  - Displays the shoot day's **General Call Time**, **Shoot Date**, and **Location** in a phone-friendly masthead.
  - Builds a unified **Call Sheet Schedule (In Time Order)** combining the general call, cast call times, scenes, lunch, and estimated wrap, with quick filters (`All`, `Scenes`, `Cast`, and `+ Show Crew`).
  - Supports **Print / Save PDF** and **Clear All Data**.
- **Navigation (`src/Components/Navbar.jsx`)**:
  - Responsive desktop and mobile navigation with URL hash syncing (`#dashboard`, `#cast`, `#cast-form`, `#crew`, `#scenes`, `#shoot-details`, `#locations`).
- **Shoot Day Details (`src/Components/ShootDeatils.jsx`)**:
  - Enter shoot date, general call time, shoot location, optional milestones, production credits, weather, and safety info (form resets to empty after saving).
- **Scenes (`src/Components/SceneList.jsx`)**:
  - Add scenes with scene number, short description, and time (plus optional end time, INT/EXT, set, pages, and cast IDs), cycle scene status (`Scheduled`, `In Progress`, `Shot`), and view them sorted chronologically.
- **Cast & Cast Form (`src/Components/Cast.jsx`, `src/Components/CastFrom.jsx`)**:
  - Add or edit cast members with name, character, call time, and optional HMU/wardrobe/on-set prep times; search, filter by status, and view sorted by call time.
- **Crew & Locations (`src/Components/Crew.jsx`, `src/Components/Location.jsx`)**:
  - Manage department crew directory, walkie channels, and set/basecamp location details.

## Data Persistence

- Call sheet data starts empty by default (`EMPTY_CALL_SHEET` in `src/data/initialCallSheet.js`) and is persisted in the browser's `localStorage` under the key `movie_call_sheet_v2`.

## Tech Stack

- React 19
- Vite 8
- Tailwind CSS 4

## Getting Started

```bash
npm install
npm run dev
```

### Scripts

- `npm run dev` — Start the Vite development server
- `npm run build` — Build for production (`dist/`)
- `npm run lint` — Run ESLint
- `npm run preview` — Preview the production build locally
