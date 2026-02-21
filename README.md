# Migrant HealthConnect

A digital health record platform for migrant workers in India, with multilingual support, QR-based health cards, and dashboards for workers, doctors, and government analytics.

**Repository:** [https://github.com/Prince-kumar223/Migrant-HealthConnect-App-Design-1](https://github.com/Prince-kumar223/Migrant-HealthConnect-App-Design-1)

## Project structure

- **`frontend/`** – React (Vite) + TypeScript UI: worker mobile view, doctor dashboard, government analytics, auth flows.
- **`backend/`** – Node.js + Express + MongoDB API: auth (JWT), users, health records.

## Quick start

### Backend

```bash
cd backend
cp .env.example .env   # Set MONGO_URI, JWT_SECRET, PORT
npm install
npm run dev
```

Runs by default on `http://localhost:5000`.

### Frontend

```bash
cd frontend
npm install
npm run dev
```

Optional: set `VITE_API_URL` (e.g. `http://localhost:5000`) if the API is on another host.

## Environment variables

| Variable       | Where    | Description              |
|----------------|----------|--------------------------|
| `MONGO_URI`    | backend  | MongoDB connection string |
| `JWT_SECRET`   | backend  | Secret for JWT signing   |
| `PORT`         | backend  | Server port (default 5000) |
| `VITE_API_URL` | frontend | Backend API base URL (optional) |

## API overview

- `POST /api/auth/register` – Register (name, mobile, password)
- `POST /api/auth/login` – Login (mobile, password) → returns token
- `GET /api/users/me` – Current user (auth required)
- `GET /api/users/:id` – User by id (doctor/admin)
- `POST /api/records` – Create/update health record (auth required)
- `GET /api/records/:userId` – Get record (owner or doctor/admin)

## Production checklist

- **Backend:** Set `NODE_ENV=production`, `JWT_SECRET` (min 32 chars), `MONGO_URI`, and `CORS_ORIGIN` to your frontend URL.
- **Frontend:** Set `VITE_API_URL` to your backend API URL before building.
- **Security:** Never commit `.env`; use your platform’s env/config for secrets.
