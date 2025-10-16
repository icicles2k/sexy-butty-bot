# Lifeguard - Sapphire JS + Prisma + Redis + Docker

## What's included
- Sapphire Framework (JavaScript)
- Discord.js v14
- Prisma ORM (PostgreSQL)
- Redis (ioredis)
- Docker + docker-compose file to run Postgres, Redis and the bot.

## Quickstart
1. Copy `.env.example` to `.env` and set `TOKEN`.
2. Build and run with Docker Compose:
   ```bash
   docker compose up --build
   ```
3. Apply Prisma migrations or run `prisma migrate deploy` inside the container.
