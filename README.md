# Uni-Fix

Uni-Fix is a web-based campus maintenance request system for students, staff, and administrators.

## Sprint 1: JWT authentication

Sprint 1 builds the backend authentication foundation for Uni-Fix. It provides account registration, login, logout, and a protected current-user endpoint. Passwords are hashed with bcrypt, and signed JWTs are stored in HTTP-only cookies.

### Requirements

- Node.js 20 or newer
- PostgreSQL

### Setup

1. Open a terminal in `backend` and install the packages with `npm install`.
2. Create a PostgreSQL database named `unifix`.
3. Copy `.env.example` to `.env` and set `DATABASE_URL` and a long random `JWT_SECRET`.
4. Start the API with `npm run dev`.

The API listens on `http://localhost:8000`. It creates the `users` table at startup.

### Authentication endpoints

| Method | Path | Purpose |
| --- | --- | --- |
| `POST` | `/api/auth/register` | Register a student or staff account |
| `POST` | `/api/auth/login` | Sign in and receive an HTTP-only JWT cookie |
| `POST` | `/api/auth/logout` | Clear the authentication cookie |
| `GET` | `/api/auth/me` | Return the signed-in user's public profile |
| `GET` | `/api/health` | Check that the API is running |

Import `postman/Uni-Fix Sprint 1.postman_collection.json` into Postman to try the endpoints. Postman keeps the login cookie for the protected `/api/auth/me` request.

Admin accounts are not created through public registration. The database role is assigned by trusted setup so a public request cannot grant itself administrator access.

