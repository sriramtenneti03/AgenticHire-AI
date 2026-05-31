# AI Recruitment Organization

Spec-driven multi-agent recruitment platform built with Next.js, Express, MongoDB, Mongoose, Qdrant-ready RAG services, and workflow visualization.

## Structure

- `client/` contains the Next.js 15 App Router frontend.
- `server/` contains the Express API, models, agents, workflow engine, uploads, logs, and tests.
- `specs/` contains all hiring, workflow, retry, evaluation, prompt, email, and RAG rules.

## Local Setup

1. Start MongoDB and Qdrant:

```bash
docker compose up -d
```

2. Configure environment files:

```bash
cp server/.env.example server/.env
cp client/.env.local.example client/.env.local
```

3. Install and run the backend:

```bash
cd server
npm install
npm run dev
```

4. Install and run the frontend:

```bash
cd client
npm install
npm run dev
```

Frontend: `http://localhost:3000`

Backend: `http://localhost:5000`

## Local Test Flow

1. Sign up as a recruiter at `/signup`.
2. Create a job at `/dashboard/jobs/create`.
3. Open the public route shown in jobs: `/jobs/:jobId/apply`.
4. Upload a PDF resume as a candidate.
5. Review the workflow graph at `/dashboard/workflows`.
6. Approve or reject the human approval checkpoint.

## Spec-Driven Rule

Business behavior is read from `specs/`. Avoid hardcoding thresholds, workflow steps, retry policies, prompt structures, or email templates in application logic.
