# Project: [PROJECT_NAME]

> Solo Agile Template - React (Bun) + FastAPI (Python)

## Quick Context

[One sentence: What is this project and who is it for?]

## Tech Stack

| Layer | Technology |
|-------|------------|
| Frontend | React 18 + Vite + Tailwind CSS |
| Backend | FastAPI + SQLAlchemy |
| Database | PostgreSQL |
| Package Manager | Bun (frontend) / pip (backend) |

## Key Commands

```bash
# Development
make dev              # Start both frontend and backend
make dev-frontend     # Frontend only (http://localhost:3000)
make dev-backend      # Backend only (http://localhost:8000)

# Testing & Quality
make test             # Run all tests
make lint             # Run linters
make format           # Format code

# Database
make db-start         # Start PostgreSQL
make db-migrate       # Run migrations
```

## Project Structure

```
frontend/             # React + Vite
  src/
    components/       # Reusable components
    pages/           # Page components
    hooks/           # Custom React hooks
    lib/             # Utilities (API client)

backend/              # FastAPI
  src/
    api/             # API routes
    config/          # Settings
    modules/         # Business modules
```

## Documentation Pointers

| Need | Location |
|------|----------|
| Current status | @STATUS.md |
| Product roadmap | @ROADMAP.md |
| Architecture | @docs/architecture/OVERVIEW.md |
| Code conventions | @docs/standards/CONVENTIONS.md |
| Domain knowledge | @docs/knowledge/DOMAIN.md |
| API Reference | http://localhost:8000/api/docs |

## Current Focus

> Update this section frequently to reflect current work

**Epic**: [Current Epic Name]
**Task**: [Current Task]
**Branch**: [Current Branch]

See @STATUS.md for detailed progress.

## Gotchas

- Frontend proxies `/api` to backend (configured in vite.config.ts)
- Backend CORS allows localhost:3000 and localhost:5173
- Database migrations are in `backend/` directory

## Quick Start for New Session

```bash
# For NEW projects - initialize based on your requirements
/project:init [brief description of your project]

# For EXISTING projects - load current context
/project:context

# See what to do next
/project:next

# When done with a task
/project:done "Brief description of what was completed"
```
