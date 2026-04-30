# AppTexas

Monorepo con:

- `frontend`: Next.js (React) + Tailwind + NextAuth + Prisma (Neon PostgreSQL)
- `backend`: Express seguro listo para Render

## 1) Frontend (Vercel + Neon)

```bash
cd frontend
npm install
cp .env.example .env
```

Completa variables:

- `DATABASE_URL` (Neon)
- `AUTH_SECRET`
- `AUTH_URL` (`http://localhost:3000` en local, URL de Vercel en prod)
- `AUTH_GOOGLE_ID`
- `AUTH_GOOGLE_SECRET`

Inicializa base:

```bash
npm run prisma:generate
npm run prisma:push
```

Ejecuta local:

```bash
npm run dev
```

Deploy en Vercel:

1. Importa `frontend` como proyecto.
2. Configura variables de entorno del `.env.example`.
3. Build command: `npm run build`
4. Output: default Next.js.

## 2) Backend (Render)

```bash
cd backend
npm install
cp .env.example .env
npm run dev
```

Endpoints:

- `GET /health`
- `POST /api/evaluate` con body `{ "expression": "2+2" }`

Deploy en Render (Web Service):

- Root Directory: `backend`
- Build Command: `npm install`
- Start Command: `npm start`
- Variables: `PORT`, `CORS_ORIGIN`

## Notas

- La proteccion de rutas del frontend aplica en `/dashboard`.
- Login soporta credenciales y Google Auth (si cargas las keys).
- Esta version implementa una calculadora cientifica avanzada estilo TI-Nspire como base inicial extensible.
