# Whack-a-Pest

Farmers Summit arcade game — whack moles and grasshoppers, climb the leaderboard, and manage your farm dashboard.

## Project structure

- `whack-a-pest/` — Vite + React + TypeScript frontend
- `api/WhackAPest.Api/` — ASP.NET Minimal API + SQLite (`whackapest.db`)
- `stitch_whack_a_pest_farmer_edition/` — Stitch UI reference exports (not modified)

## Run locally

**Terminal 1 — API**

```bash
cd api/WhackAPest.Api
dotnet run
```

API: http://localhost:5000

**Terminal 2 — Frontend**

```bash
cd whack-a-pest
npm install
npm run dev
```

App: http://localhost:5173

Set `VITE_API_URL` in `whack-a-pest/.env` if the API runs on a different host.

## Gameplay

- 3×3 hole grid, 45-second rounds
- Mole: 10 pts · Grasshopper: 15 pts
- Combo multiplier: ×2 at 3 hits, ×3 at 5 hits
- Scores persist to SQLite via the API

## API endpoints

| Method | Path |
|--------|------|
| POST | `/api/players` |
| GET | `/api/players/{id}/stats` |
| POST | `/api/scores` |
| GET | `/api/leaderboard?limit=10&playerId={id}` |
| GET | `/api/leaderboard/around/{playerId}` |
