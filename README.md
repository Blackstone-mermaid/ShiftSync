# ShiftSync — Workforce Intelligence Platform

A centralized, multi-tenant Workforce Intelligence and Optimization Platform that helps organizations manage employees, projects, tasks, availability, leave, approvals, scheduling, and workforce analytics through one intelligent system.

## Architecture

### Frontend
- React + TypeScript + Vite
- Tailwind CSS for styling
- shadcn/ui + Radix UI for components
- Motion for animations
- Lucide for icons
- Zustand for global state
- TanStack Query for API state
- React Hook Form + Zod for forms
- Recharts for analytics
- FullCalendar for scheduling

### Backend
- Node.js + Express.js
- MongoDB + Mongoose
- JWT authentication
- RBAC + ABAC authorization
- Socket.IO for real-time updates
- Redis + BullMQ for background jobs

### Optimization & AI
- Python + FastAPI
- Google OR-Tools CP-SAT for scheduling
- scikit-learn + XGBoost for ML models
- LLM API for AI assistants

## Getting Started

### Quick Start (no Docker / no MongoDB / no Redis required)

The backend can run fully self-contained: it uses an in-memory MongoDB
(`mongodb-memory-server`) when `MONGODB_URI=memory` and treats Redis as
optional. Demo data is seeded automatically on startup.

```bash
npm install
npm run dev        # backend :5000 + frontend :5173
```

Open http://localhost:5173 and sign in:

| Portal   | Credentials                                                        |
| -------- | ------------------------------------------------------------------ |
| Admin    | `admin@acme.com` / `Admin123!` (role: `SUPER_ADMIN`)               |
| Employee | code `EMP-001`, email `sarah@acme.com` / `Password123!`            |
|          | `EMP-002` mike@acme.com, `EMP-003` emily@acme.com, `EMP-004` alex@acme.com — same password |

> Note: in-memory data is lost when the backend restarts. To persist data,
> set `MONGODB_URI=mongodb://localhost:27017/workforce` and run MongoDB.

### Prerequisites (full stack)
- Node.js >= 18.0.0
- Python >= 3.9
- MongoDB (local or Atlas) — optional for dev
- Redis (local or cloud) — optional

### Installation

```bash
# Install all dependencies
npm run install:all

# Configure environment variables
# Copy .env.example files and configure

# Start development servers
npm run dev

# Or individually
npm run dev:backend     # API on :5000
npm run dev:frontend    # UI on :5173
npm run dev:python      # FastAPI optimization service on :8000 (optional)
```

### Docker (full stack)

```bash
docker-compose up --build
# frontend → http://localhost, backend → :5000, python → :8000
```

### Environment Setup

**backend/.env:**
```
PORT=5000
MONGODB_URI=memory            # or mongodb://localhost:27017/workforce
REDIS_URL=disabled            # or redis://localhost:6379
SEED_ON_START=true            # seed demo org/users/employees on boot
JWT_SECRET=your-jwt-secret
JWT_REFRESH_SECRET=your-refresh-secret
NODE_ENV=development
```

**frontend/.env:**
```
VITE_API_URL=http://localhost:5000/api
VITE_APP_NAME=ShiftSync
```

**python-service/.env:**
```
API_PORT=8000
BACKEND_URL=http://localhost:5000
```

## Project Structure

```
workforce/
├── frontend/          # React + TypeScript frontend
├── backend/           # Node.js + Express backend
├── python-service/    # Python FastAPI optimization service
├── shared/            # Shared types and utilities
└── docs/              # Documentation
```

## Features

### Admin Portal
- Organization overview and analytics
- Employee and department management
- Project and task management
- Smart scheduling with OR-Tools
- Leave and progress approvals
- Workforce analytics and insights
- AI-powered workforce assistant

### Employee Portal
- Personal dashboard
- My Work and My Schedule
- Leave requests
- Progress submissions
- AI Copilot for task assistance

### Scheduling Engine
- Random baseline assignment
- Greedy scheduling
- OR-Tools CP-SAT optimization
- Constraint-based scheduling
- Schedule versioning
- Dynamic rescheduling

### AI & ML
- Employee AI Copilot
- Admin Workforce Assistant
- Task duration prediction
- Deadline risk prediction
- Capacity forecasting
- Workload imbalance detection

## License

Proprietary - All rights reserved
