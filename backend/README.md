# Migrant HealthConnect - Backend (Scaffold)

Node.js + Express + MongoDB starter backend for the Migrant HealthConnect project.

## Included
- Authentication (register/login) with JWT
- User model (worker/doctor/admin)
- HealthRecord model (medical history, vaccinations, lab reports)
- Basic routes: /api/auth, /api/users, /api/records
- Middleware: authMiddleware, roleMiddleware
- Example .env.example and package.json

## Quick start
1. Copy `.env.example` to `.env` and fill values.
2. `npm install`
3. `npm run dev`
