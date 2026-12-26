# Bug Tracker

Full-stack bug tracking application built with React, Express, TypeScript,
PostgreSQL, and Playwright.

## Prerequisites

- Node.js 20+
- Docker and Docker Compose
- npm 10+

## Getting started

### 1. Clone and install

```bash
git clone <repo-url>
cd Bug-Tracker
npm install
```

### 2. Configure environment

```bash
cp .env.example .env
```

Edit `.env` if you need to change the defaults.

### 3. Start PostgreSQL

```bash
npm run db:up
```

This starts a PostgreSQL 16 container on port 5432.

### 4. Run the app

```bash
npm run dev
```

This starts both the React client (http://localhost:5173) and the Express API
server (http://localhost:3001) concurrently.

### 5. Build for production

```bash
npm run build
```

Builds both client and server. The client output goes to `client/dist/` and the
server output to `server/dist/`.

## Available scripts

| Script | Description |
|---|---|
| `npm run dev` | Start client and server in dev mode |
| `npm run build` | Build both workspaces |
| `npm run lint` | Lint all TypeScript files |
| `npm run test:e2e` | Run Playwright end-to-end tests |
| `npm run db:up` | Start PostgreSQL via Docker Compose |
| `npm run db:down` | Stop PostgreSQL |

## Running tests

Install Playwright browsers (first time only):

```bash
npx playwright install chromium
```

Run the end-to-end tests:

```bash
npm run test:e2e
```

Playwright automatically starts the Vite dev server before running tests.

## CI

GitHub Actions runs lint, build, and Playwright tests on every pull request to
`main`. See `.github/workflows/ci.yml`.

## Project structure

```
Bug-Tracker/
  client/          React + Vite + TypeScript frontend
  server/          Express + TypeScript API server
  e2e/             Playwright end-to-end tests
  .github/         CI workflow
  docker-compose.yml
```
