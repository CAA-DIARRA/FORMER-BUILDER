# FORM BUILDER — Next.js + Prisma

App pour créer un **formulaire d'évaluation** (intitulé, formateur, date, lieu), collecter des réponses, **exporter en Excel**, afficher **stats** et **QR code**.

## Dev local
```bash
npm install
cp .env.example .env
# éditer DATABASE_URL vers votre Postgres
npx prisma migrate dev -n init
npm run dev
```

## Docker (local sans Vercel)
```bash
docker compose up -d --build
# http://localhost:3000
```

## Déploiement GitHub → VPS (sans Vercel)
Secrets: `VPS_HOST`, `VPS_USER`, `VPS_SSH_KEY`, `VPS_PROJECT_DIR`, (`VPS_PORT`), (`GHCR_TOKEN` si repo privé).
Push sur main => build image GHCR => SSH => `docker compose up -d`.

## Pages
- `/dashboard`, `/forms/new`, `/forms/[formId]/edit`, `/f/[slug]`

## API
- `POST/GET /api/forms`, `GET/PATCH/DELETE /api/forms/[formId]`
- `POST /api/forms/[formId]/responses`
- `GET /api/forms/[formId]/stats`
- `GET /api/forms/[formId]/export`
- `GET /api/forms/[formId]/qrcode`
