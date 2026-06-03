# Ally

Multi-tenant SaaS platform with RBAC, built with Next.js and NestJS.

## Prerequisites

- Node.js 20+
- Docker & Docker Compose

## Quick start

### 1. Start PostgreSQL

```bash
docker compose up -d
```

### 2. Backend

```bash
cd backend
cp .env.example .env
npm install
npx prisma generate
npx prisma migrate dev --name init
npx prisma db seed
npm run start:dev
```

API: `http://localhost:3002/api/v1`  
Swagger: `http://localhost:3002/api/docs`

### 3. Frontend

```bash
cd frontend
cp .env.example .env.local
npm install
npm run dev
```

App: `http://localhost:3000`

## Organizations & RBAC (admin)

All relationships use **integer ids** (`1`, `2`, `3`…) — `organization_id`, `role_id`, `user_id`, `member.id`. Permission **codes** in JWT remain strings (`org:read`); `permissions.id` is numeric for `role_permissions`.

After pulling schema changes, reset the database (wipes data):

```bash
cd backend
npx prisma migrate deploy
npx prisma db seed
npm run db:verify
```

Then **sign up again** (old UUID accounts are incompatible). Verify with `npm run db:verify` — you should see `id=1`, `id=2`, etc.

**After any Prisma schema/migration change**, restart the backend (`Ctrl+C`, then `npm run start` or `npm run dev`). A long-running server keeps the old Prisma client in memory and can cause `incorrect binary data format in bind parameter` on register.

### How it works

1. **Sign up** creates a user, an organization (by `id`), default **Owner** and **Member** roles, and links the user via `organization_members.role_id`.
2. **Switch organization** (`POST /auth/switch-organization` with `organizationId`) reloads JWT permissions for that tenant.
3. **Admin panel** at `/admin` (Owners have full access):
   - **Organization** — view/edit current org, create new orgs (`org:create`)
   - **Roles** — create custom roles, assign permission keys (`role:manage`)
   - **Members** — invite by email + `role_id`, change role, remove (`user:*`)

### Permission keys

| Key | Purpose |
|-----|---------|
| `org:create` | Create organizations |
| `org:read` | View current organization |
| `org:update` | Rename organization |
| `role:manage` | CRUD roles & assign permissions |
| `user:invite` | Add members |
| `user:read` | List members |
| `user:remove` | Remove members |

API docs: `http://localhost:3002/api/docs` — tags `organizations`, `admin / roles`, `admin / members`.

## Auth flows

- **Sign up** → email OTP verification → dashboard
- **Login** → optional 2FA OTP → org picker (if multiple orgs) → dashboard
- **Forgot password** → OTP → reset password

OTP codes are logged to the backend console in development (`MailService`).

## Project structure

- `backend/` — NestJS API, Prisma, PostgreSQL
- `frontend/` — Next.js App Router, auth pages
- `docs/` — architecture and coding standards

## Development notes

- Postgres runs on host port **5433** (see `docker-compose.yml`) to avoid conflicts with a local Postgres on 5432.
- Backend default port is **3002** (configure via `PORT` in `backend/.env`).
- OpenAPI JSON export: `http://localhost:3002/api/docs-json`

## API response format

```json
{
  "success": true,
  "message": "",
  "data": {}
}
```
