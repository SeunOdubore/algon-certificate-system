# ALGON Local Government Certificate System

A web application for the Association of Local Government of Nigeria (ALGON) to issue and verify Local Government of Origin Certificates.

## Features
- Master Admin dashboard (RBAC)
- Local Government Admin dashboard
- Online application form
- Secure certificate generation with unique control number
- Certificate verification

## Setup
1. Clone repo
2. `cd server && npm install`
3. Configure `.env`
4. `npx prisma db push`
5. `cd ../client && npm install`
6. `npm start` (client) and `npm run dev` (server)