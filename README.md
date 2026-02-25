Health care platform for migrant 
## Project structure

- **`frontend/`** – React (Vite) + TypeScript UI: worker mobile view, doctor dashboard, government analytics, auth flows.
- **`backend/`** – Node.js + Express + MongoDB API: auth (JWT), users, health records.

For a detailed breakdown of libraries and versions, see [TECH_STACK.md](./TECH_STACK.md).

### Backend

```bash
cd backend
cp .env.example .env   
npm install
npm run dev
```

Runs by default on `http://localhost:5000`.


Optional: set `VITE_API_URL` (e.g. `http://localhost:5000`) if the API is on another host.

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
