# CredPal Backend Take-Home Assignment

## Overview
A clean, production-ready CRUD API with authentication, strong structure. Built with Node.js, TypeScript, Express, and MongoDB.

## Features
- User registration & authentication (JWT)
- Wallet CRUD (protected routes)
- Consistent API responses
- Centralized error handling
- DTO validation
- Security best practices (helmet, CORS, hashed passwords)
- Dockerized for easy deployment


## Architecture
- **src/config/**: App, env, and DB config
- **src/modules/**: Feature-based modules (auth, users, wallets)
   - Each module uses MVC: `model/`, `service/`, `controller/`, and `index.ts` (router entry)
- **src/common/**: Shared logic (errors, responses, middlewares)
- **src/types/**: Global types & Express Request augmentation (for JWT user)


## Setup
1. Clone the repo
2. Copy `.env.example` to `.env` and fill in values
3. Install dependencies:
   ```bash
   npm install
   ```
4. Start the server (dev):
   ```bash
   npm run dev
   ```

## Docker
- Build and run with Docker Compose:
  ```bash
  docker-compose up --build
  ```

## Environment Variables
- See `.env.example` for required variables


## API Endpoints
- Auth: `/api/auth/register`, `/api/auth/login`
- Wallets: `/api/wallets`, `/api/wallets/:id`

- Routing is handled in `src/app.ts` by importing each module's `index.ts`.
- All responses are unified (see `src/common/responses`).
- See `/postman/credpal-api.postman_collection.json` for ready-to-use API tests.


## Postman
- Collection in `/postman` (auto JWT, env vars)
- Make sure to login first to set the `token` variable for wallet requests.

---
