# Workforce Intelligence Platform - Project Guide

## Project Overview
A centralized, multi-tenant Workforce Intelligence and Optimization Platform for managing employees, projects, tasks, availability, leave, approvals, scheduling, and workforce analytics.

## Technology Stack

### Frontend
- React 18 + TypeScript
- Vite (build tool)
- Tailwind CSS (styling)
- shadcn/ui + Radix UI (components)
- Motion (animations)
- Lucide (icons)
- Zustand (global state)
- TanStack Query (API state)
- React Hook Form + Zod (forms)
- Recharts (charts)
- FullCalendar (calendar)

### Backend
- Node.js + Express.js
- MongoDB + Mongoose
- JWT authentication
- Redis + BullMQ (background jobs)
- Socket.IO (real-time)

### Python Service
- FastAPI
- Google OR-Tools (CP-SAT scheduling)
- scikit-learn + XGBoost (ML models)

## Project Structure

```
workforce/
├── frontend/              # React + TypeScript frontend
│   ├── src/
│   │   ├── app/          # App configuration
│   │   ├── components/   # UI components
│   │   ├── features/     # Feature modules
│   │   ├── layouts/      # Layout components
│   │   ├── lib/          # Utilities
│   │   └── styles/       # Global styles
│   ├── package.json
│   └── vite.config.ts
│
├── backend/              # Node.js + Express backend
│   ├── src/
│   │   ├── config/       # Database, Redis config
│   │   ├── middleware/   # Auth, error handling
│   │   ├── modules/      # Business modules
│   │   ├── services/     # External services
│   │   └── utils/        # Utilities
│   ├── package.json
│   └── tsconfig.json
│
├── python-service/       # Python FastAPI optimization
│   ├── app/
│   │   ├── api/          # API routes
│   │   ├── models/       # ML models
│   │   └── services/     # Optimization services
│   └── requirements.txt
│
└── shared/               # Shared types and utilities
```

## Brand Colors

### Primary Brand Palette
- Forest Green: #145C43 (primary buttons, selected navigation)
- Primary Green: #20845F (charts, progress indicators)
- Pale Green: #DDF1E6 (highlighted cards, success states)
- Charcoal: #111827 (text, headings)
- Background: #F5F7F6 (application background)
- Card White: #FFFFFF (cards, tables)

### Dark Theme
- Main background: #101714
- Sidebar: #0B100E
- Cards: #18221D
- Elevated surfaces: #202D25
- Primary text: #F5F7F5
- Secondary text: #A6B2AA
- Accent green: #39A878
- Borders: #29372F

## Design Tokens

### Typography
- Font: Inter
- Main heading: 24-28px
- Section heading: 17-20px
- Card heading: 14-16px
- Body text: 13-14px
- Supporting text: 12px

### Spacing
- Border radius: lg (0.75rem), md (0.5rem), sm (0.375rem)
- Shadows: subtle, card, elevated

### Animations
- Hover: 120-180ms
- Button press: 100-140ms
- Dropdown: 160-200ms
- Modal: 180-240ms
- Drawer: 220-280ms

## Installation Commands

```bash
# Install all dependencies
npm run install:all

# Start development servers
npm run dev

# Start backend only
npm run dev:backend

# Start frontend only
npm run dev:frontend

# Build for production
npm run build
```

## Environment Setup

### Backend (.env)
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/workforce
JWT_SECRET=your-jwt-secret
JWT_REFRESH_SECRET=your-refresh-secret
REDIS_URL=redis://localhost:6379
CORS_ORIGIN=http://localhost:5173
```

### Frontend (.env)
```
VITE_API_URL=http://localhost:5000/api
VITE_WS_URL=ws://localhost:5000
VITE_APP_NAME=Workforce Intelligence
```

## Key Features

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

## Implementation Status

### Completed
- ✅ Project structure and configuration (monorepo: frontend, backend, python-service)
- ✅ Design system with Tailwind CSS (brand greens, dark mode, Inter)
- ✅ Frontend foundation (React + TypeScript + Vite, shadcn-style UI kit)
- ✅ Backend foundation (Node.js + Express + TypeScript, MongoDB, Redis, JWT middleware)
- ✅ Authentication (JWT access/refresh, employee + admin login endpoints, auth store)
- ✅ Database models (organizations, users, employees, departments, skills, projects, workItems, leaves, availability, assignments, progress, schedules, attendance, notifications)
- ✅ CRUD modules (employees w/ CSV import, departments, skills, projects, work items, availability, attendance, notifications)
- ✅ Approval workflows (leave approve/reject/cancel, progress submit/approve/reject/clarify)
- ✅ Scheduling (random, greedy, OR-Tools bridge; schedule versioning; publish)
- ✅ AI service (rule-based assistant + Python FastAPI predict/optimize endpoints)
- ✅ Analytics service + Recharts dashboards
- ✅ Admin pages (dashboard, employees, departments, projects, tasks, calendar, scheduling, leave, approvals, analytics, AI insights, settings)
- ✅ Employee pages (dashboard, my work + progress submit, schedule calendar + clock in/out, leave, performance, notifications, AI assistant)
- ✅ Docker + docker-compose + nginx config

### Remaining / Next Steps
- ⏳ Seed data script for demo login
- ⏳ RBAC/ABAC enforcement middleware per role
- ⏳ Socket.IO real-time notifications
- ⏳ BullMQ background jobs wiring
- ⏳ Automated tests (Jest/Vitest/Playwright)
- ⏳ ML model training pipeline in python-service

## Database Models

### Organization
- name, code, industry, size
- address, contact
- settings (timezone, working hours)
- subscription (plan, max employees)

### User
- organizationId, email, password
- role (SUPER_ADMIN, HR_MANAGER, PROJECT_MANAGER, etc.)
- status

### Employee
- organizationId, userId, employeeCode
- firstName, lastName, email
- departmentId, managerId
- designation, employmentType
- skills, certifications
- status, joiningDate

### Department
- organizationId, name, code
- description, headId
- budget, location

### Skill
- organizationId, name, category
- description, proficiencyLevels

### Project
- organizationId, name, code
- departmentId, managerId
- priority, status
- startDate, endDate
- progress, industryType

### WorkItem
- organizationId, projectId
- title, description
- priority, status
- requiredSkills, estimatedDuration
- deadline, dependencies
- requiredEmployees

### LeaveRequest
- organizationId, employeeId
- leaveType, startDate, endDate
- reason, status
- reviewedBy, reviewedAt

## API Endpoints (Planned)

### Authentication
- POST /api/auth/login
- POST /api/auth/refresh
- POST /api/auth/logout

### Employees
- GET /api/employees
- POST /api/employees
- GET /api/employees/:id
- POST /api/employees/import

### Projects
- GET /api/projects
- POST /api/projects
- GET /api/projects/:id

### Work Items
- GET /api/work
- POST /api/work
- GET /api/work/my-work

### Leaves
- POST /api/leaves
- PATCH /api/leaves/:id/approve

### Progress
- POST /api/progress
- PATCH /api/progress/:id/approve

### Scheduling
- POST /api/schedules/generate
- GET /api/schedules/:id
- POST /api/schedules/:id/publish

### AI
- POST /api/ai/chat

## Development Notes

### Code Style
- Use TypeScript for type safety
- Follow existing component patterns
- Maintain consistent naming conventions
- Add comments for complex logic

### Testing
- Unit tests for business logic
- API tests for endpoints
- Component tests for UI
- E2E tests for critical flows

### Security
- Never store plaintext passwords
- Use JWT with secure cookies
- Implement RBAC/ABAC
- Validate all inputs
- Rate limit API endpoints

## Next Steps

1. Complete authentication system with JWT
2. Implement employee CRUD operations
3. Build project and task management
4. Create approval workflows
5. Implement scheduling algorithms
6. Set up Python optimization service
7. Add AI assistants
8. Build analytics dashboards
9. Add comprehensive testing
10. Configure deployment
