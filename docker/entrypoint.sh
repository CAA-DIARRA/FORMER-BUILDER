#!/usr/bin/env bash
set -e
if [ -n "$DATABASE_URL" ]; then npx prisma migrate deploy; fi
npm run start
