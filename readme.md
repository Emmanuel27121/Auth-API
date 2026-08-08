# Auth API

A secure REST API built with Express and Supabase Auth. Handles user
signup, login, and logout, and protects specific routes so they only
respond to authenticated users with a valid JWT.

## Setup

1. Clone the repo:
   git clone https://github.com/Emmanuel27121/Auth-API.git
   cd Auth-API

2. Install dependencies:
   npm install

3. Copy .env.example to .env and fill in your own Supabase project values:
   SUPABASE_URL=your_project_url
   SUPABASE_KEY=your_anon_key
   PORT=3000

   Get these from your Supabase Dashboard → Project Settings → API.

## Run

npm run dev

Server starts on http://localhost:3000. Interactive API docs (Swagger)
are at http://localhost:3000/docs.

## API Reference

| Method | Route | Auth required | Description |
|--------|-------|----------------|-------------|
| POST | /auth/signup | No | Create a new user account |
| POST | /auth/login | No | Authenticate & return a JWT |
| POST | /auth/logout | Yes (Bearer token) | End the user's session |
| GET | /protected/profile | Yes (Bearer token) | Read private profile data |
| GET | /protected/dashboard | Yes (Bearer token) | Example second protected route (shows middleware reuse) |
| GET | /public/info | No | Read public, open data |

## Swagger UI

![Swagger screenshot](./Swagger%20Ui.png)

## Notes

- Passwords are never hashed or stored by this server — Supabase Auth
  handles that entirely.
- Token verification happens via supabase.auth.getUser(token), a real
  network call to Supabase, so it can't be spoofed locally.
- The same requireAuth middleware guards every protected route — no
  duplicated auth logic.