# APH Assistant

A production-ready offline-first assistant for APH Pflege Hamburg, built with Expo/React Native and a Node.js + Express + Prisma backend.

## Mobile App (Expo)

Location: [`app/`](./app)

### Features
- Multilingual UI (German & Persian) with full RTL/LTR switching.
- Secure offline storage using AsyncStorage.
- Local AI engine that classifies intents (events, reminders, contacts, notes) without external LLM calls.
- Calendar, dashboard, patient management, memory notes and reminders.
- Optional voice feedback via `expo-speech` and local notifications.

### Getting Started
```bash
cd app
npm install
npm run start # or expo start
```

Set `EXPO_PUBLIC_API_URL` if you deploy the backend somewhere else.

## Backend (Node.js / Prisma)

Location: [`server/`](./server)

### Features
- JWT authentication & profile endpoints
- Calendar, patients, and contact synchronization
- PostgreSQL schema managed via Prisma

### Getting Started
```bash
cd server
cp .env.example .env
npm install
npx prisma migrate dev
npm run dev
```

## Local AI Engine

The app ships with `src/services/aiEngine.ts` that interprets German and Persian free-form input using:
- Keyword & pattern recognition for intents
- Chrono date parsing (German + fallback)
- Entity extraction for patients, rooms, medications

This allows nurses to type or dictate tasks like “یادآوری دارو برای خانم رضایی ساعت ۸ صبح” and have them automatically scheduled.

## Project Structure
```
app/     Expo React Native client
server/  Express + Prisma backend
```

## Scripts
- `npm run lint` (app) – ESLint for TypeScript sources
- `npm run dev` (server) – start backend with hot reload

## License
Copyright © 2024 APH.
