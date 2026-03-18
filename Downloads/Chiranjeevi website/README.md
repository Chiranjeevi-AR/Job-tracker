# Chiranjeevi A R Portfolio (Full Stack)

A production-inspired developer portfolio built with React + Tailwind (frontend), Express + MongoDB (backend), and Docker + GitHub Actions for CI/CD.

## Features
- Modern dark, responsive portfolio website
- Dynamic project and experience data fetched from backend API
- Contact form with backend persistence to MongoDB
- Dockerized frontend and backend
- Local development with docker-compose
- JWT admin API (optional extension)

## Local setup (dev)

1. Clone and install dependencies:
```bash
npm install
cd server
npm install
```

2. Copy env files:
```bash
cp server/.env.example server/.env
```

3. Start MongoDB and backend API with docker-compose:
```bash
docker compose up --build
```

4. Seed data:
```bash
docker compose exec backend npm run seed
```

5. Start frontend dev server:
```bash
cd ..
npm run dev
```

Open `http://localhost:5173`.

## Backend quick start
```bash
cd server
npm run dev
```

## API endpoints
- `GET /api/projects`
- `GET /api/experience`
- `POST /api/contact`
- `POST /api/admin/login` (admin token)
- `GET /api/admin/projects` (protected)
- `POST /api/admin/projects` (protected)
- `GET /api/admin/contacts` (protected)

## Admin JWT quick usage
1. Set admin credentials in `server/.env`:
```bash
ADMIN_EMAIL=admin@portfolio.com
ADMIN_PASSWORD=StrongPass123
JWT_SECRET=supersecretkey
```
2. Login:
```bash
curl -X POST http://localhost:5000/api/admin/login -H "Content-Type: application/json" -d '{"email":"admin@portfolio.com","password":"StrongPass123"}'
```
3. Use returned token:
```bash
curl -H "Authorization: Bearer <token>" http://localhost:5000/api/admin/projects
```

## Testing
- Backend tests:
```bash
cd server
npm test
```

## Deployment
- Frontend: Build with `npm run build`, deploy to Vercel.
- Backend: Deploy to Render or EC2; configure `MONGO_URI`.

## Docker
- Build and run:
```bash
docker compose up --build
```

## Notes
- Ensure `server/.env` contains your MongoDB URI.
- For production, add `JWT_SECRET` and secure admin endpoints.
