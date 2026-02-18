# Task List App

Simple full-stack task list app for learning JavaScript, REST APIs, and frontend-backend request flow.

## Tech Stack

- Backend: NestJS (TypeScript)
- Frontend: React + Vite
- API style: REST (`GET`, `POST`, `PUT`, `PATCH`, `DELETE`)
- Data storage: In-memory array (no database yet)

## Project Structure

```text
task-list-app/
  backend/    # NestJS API
  frontend/   # React + Vite UI
```

## Prerequisites

- Node.js (LTS recommended)
- npm

## Installation

Install dependencies in both apps:

```bash
cd backend
npm install

cd ../frontend
npm install
```

## Running the App

Run backend and frontend in separate terminals.

### 1) Start Backend (NestJS)

```bash
cd backend
npm run start:dev
```

Backend URL: `http://localhost:3000`

### 2) Start Frontend (React + Vite)

```bash
cd frontend
npm run dev
```

Frontend URL: `http://localhost:5173`

## API Endpoints

Base URL: `http://localhost:3000/tasks`

- `GET /tasks` -> list all tasks
- `POST /tasks` -> create task  
  Body: `{ "title": "Learn React" }`
- `PUT /tasks/:id` -> full update  
  Body: `{ "title": "Learn React deeply", "completed": true }`
- `PATCH /tasks/:id` -> partial update  
  Body: `{ "completed": true }`
- `DELETE /tasks/:id` -> delete task

Task shape:

```json
{
  "id": 1,
  "title": "Learn nestjs",
  "completed": false
}
```

## End-to-End Request Logging

This project includes logs on both sides so you can trace request flow.

- Frontend logs in browser DevTools console:
  - `[Frontend -> Backend] Sending request`
  - `[Backend -> Frontend] Received response`
- Backend logs in terminal:
  - Route-level logs in controller
  - Business-logic logs in service

Flow:

1. UI action in React (button/form).
2. `frontend/src/api.js` sends `fetch` request.
3. Nest controller receives request.
4. Nest service processes data.
5. Response returns to frontend.
6. UI refreshes with latest tasks.

## Testing (Backend)

```bash
cd backend
npm run test
```

## Notes

- Data is stored in memory, so tasks reset when backend restarts.
- CORS is enabled in backend so frontend can call API from a different port.

