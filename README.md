# Digital Services

A full-stack web app with React frontend and Express/Node.js backend using LibSQL/Turso.

## Tech Stack
- Frontend: React + Vite + TailwindCSS
- Backend: Express.js + TypeScript
- Database: LibSQL (SQLite-compatible)

## Prerequisites
- Node.js (v18+)
- npm

## Setup & Run

### 1. Install dependencies
```bash
npm install
```

### 2. Push the database schema
```bash
npm run db:push
```

### 3. Start the development server
```bash
npm run dev
```

The app runs on **http://localhost:5000** (frontend + backend served together).

## Production Build
```bash
npm run build
npm run start
```
