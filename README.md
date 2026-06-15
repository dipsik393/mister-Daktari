# DaktariHub

DaktariHub is a full-stack hospital/clinic management system (React frontend + Node/Express backend, MongoDB).

## Repository
- backend/ — Express API and server
- frontend/ — Vite + React frontend

## Prerequisites
- Node.js v16+ and npm
- MongoDB instance (Atlas or local)

## Environment variables
Create a `.env` file in `backend/` with at least:

- `DB_Url` — MongoDB connection string
- `JWT_SECRET` — JWT signing secret (optional; a default exists for development)
- `PORT` — backend port (optional; defaults to 6005)

## Setup
From the repository root you can install and run each part separately.

Backend (API):

```powershell
cd backend
npm install
npm run dev    # development with nodemon
# or for production
npm start
```

Frontend (client):

```powershell
cd frontend
npm install
npm run dev    # starts Vite dev server
# build for production
npm run build
```

Run both concurrently (from repo root):

```powershell
# using npx concurrently (no global install required)
npx concurrently "npm run dev --prefix backend" "npm run dev --prefix frontend"
```

Note: the root `package.json` contains a `start` script that attempts to run both services; it may require fixing (space in `--prefix`). The `npx concurrently` command above works without editing files.

## Useful commands
- Backend logs: check `backend/server.js` output
- Seed/admin creation: see `backend/createAdmin.cjs` and `backend/generate-jwt.js`

## Development notes
- Backend uses `dotenv` — ensure `.env` is loaded before starting.
- Frontend uses Vite and expects the API to run at the configured backend URL.

## Contact
For questions or help, open an issue or contact the project maintainers.
