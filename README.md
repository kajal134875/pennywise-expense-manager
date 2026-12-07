# Pennywise — Personal Expense & Finance Manager

A MERN full-stack starter application for tracking personal income, expenses and monthly category budgets.

## Features
- User registration and login with bcrypt password hashing and JWT authentication
- User-owned income and expense transactions (create, list, update, delete)
- Monthly dashboard totals and spending-by-category analytics
- Monthly category budgets with spent/remaining progress
- Search transactions and export the currently loaded month to CSV
- Responsive React interface with a modern SaaS visual theme

## Technology
- React 18 + Vite, Recharts, Lucide React, Axios
- Node.js + Express, MongoDB + Mongoose
- JWT, bcryptjs, express-validator

## Project structure
```
backend/
  src/models/       User, Transaction, Budget
  src/middleware/   JWT authentication
  src/routes/       auth, transactions, budgets, dashboard
  src/server.js
frontend/
  src/App.jsx
  src/api.js
  src/main.jsx
  src/style.css
```

## Run locally
### 1. Backend
```bash
cd backend
npm install
cp .env.example .env
```
Edit `backend/.env` and set a MongoDB Atlas connection string and a long random JWT secret. Set `CLIENT_URL=http://localhost:5173`.

```bash
npm run dev
```
The API runs on `http://localhost:5000`; health check: `http://localhost:5000/api/health`.

### 2. Frontend
In a second terminal:
```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```
Open the Vite URL (normally `http://localhost:5173`). Register a new account to begin. Each account can access only its own records.

## API overview
All paths are prefixed with `/api`.

| Method | Endpoint | Auth | Purpose |
|---|---|---|---|
| POST | `/auth/register` | No | Create account |
| POST | `/auth/login` | No | Sign in |
| GET | `/auth/me` | Yes | Current account |
| GET/POST | `/transactions` | Yes | List/create transactions |
| PUT/DELETE | `/transactions/:id` | Yes | Update/delete own transaction |
| GET/POST | `/budgets` | Yes | List/upsert monthly category budget |
| DELETE | `/budgets/:id` | Yes | Delete own budget |
| GET | `/dashboard/summary?month=YYYY-MM` | Yes | Monthly totals and category breakdown |

## Deployment outline
- Deploy `backend` as a Node web service on Render. Set `MONGO_URI`, `JWT_SECRET`, `CLIENT_URL` (the exact Vercel frontend origin), `NODE_ENV=production`.
- Deploy `frontend` on Vercel with root directory `frontend` and build command `npm run build`, output directory `dist`.
- Set Vercel environment variable `VITE_API_URL=https://YOUR-RENDER-SERVICE.onrender.com/api`.
- Redeploy after changing environment variables.
- Restrict MongoDB Atlas network access appropriately. Never commit `.env` files or secrets.

## Important notes / next improvements
This is a functional starter, not a fully audited production finance product. Add automated tests, pagination, stricter rate limiting, account deletion, password reset, and additional validation before production use. Currency is currently formatted as INR. CSV export includes the currently fetched transaction list (API caps the list at 500).
