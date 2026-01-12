# Solo Agile Template

A full-stack project template designed for individual developers working with AI assistants (Claude Code).

**Tech Stack**: React (Bun) + FastAPI (Python)

## Overview

This template provides:
- **Frontend**: React 18 + Vite + Tailwind CSS (managed by Bun)
- **Backend**: FastAPI + SQLAlchemy + PostgreSQL
- Documentation structure optimized for AI-assisted development
- Session-based development workflows with Claude Code

## Quick Start

```bash
# 1. Clone or copy this template
git clone [template-url] my-project
cd my-project

# 2. Initialize project
chmod +x init-project.sh
./init-project.sh "my-project"

# 3. Start development
make install    # Install all dependencies
make dev        # Start frontend (3000) + backend (8000)
```

### Manual Setup

```bash
# Frontend
cd frontend
bun install
bun run dev     # http://localhost:3000

# Backend (new terminal)
cd backend
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
uvicorn src.main:app --reload  # http://localhost:8000
```

## Project Structure

```
project/
|-- frontend/                 # React + Vite + Tailwind
|   |-- src/
|   |   |-- components/       # Reusable components
|   |   |-- pages/           # Page components
|   |   |-- hooks/           # Custom hooks
|   |   |-- lib/             # Utilities (api client, etc.)
|   |   |-- styles/          # Global styles
|   |   |-- App.tsx
|   |   |-- main.tsx
|   |-- package.json
|   |-- vite.config.ts
|   |-- tailwind.config.js
|
|-- backend/                  # FastAPI + SQLAlchemy
|   |-- src/
|   |   |-- api/             # API routes
|   |   |-- config/          # Configuration
|   |   |-- modules/         # Business modules
|   |   |-- main.py          # Application entry
|   |-- tests/
|   |-- requirements.txt
|   |-- pyproject.toml
|
|-- docs/                     # Documentation
|-- epics/                    # Feature planning
|-- .claude/                  # Claude Code commands
|-- Makefile                  # Project commands
|-- docker-compose.yml
```

## Using with Claude Code

### Start a Session

```bash
claude
> /project:context    # Load current work context
```

### During Development

```bash
> /project:next       # Get next recommended task
> /project:module user # Load specific module context
> /project:review     # Code review current changes
```

### End a Session

```bash
> /project:done "Completed feature X"
> /project:standup    # Generate progress summary
```

## Make Commands

| Command | Description |
|---------|-------------|
| `make install` | Install all dependencies |
| `make dev` | Start frontend + backend |
| `make dev-frontend` | Start frontend only (port 3000) |
| `make dev-backend` | Start backend only (port 8000) |
| `make test` | Run all tests |
| `make lint` | Run all linters |
| `make format` | Format all code |
| `make build` | Build for production |
| `make db-start` | Start PostgreSQL |
| `make db-migrate` | Run database migrations |

## API Documentation

When running in development mode:
- Swagger UI: http://localhost:8000/api/docs
- ReDoc: http://localhost:8000/api/redoc

## Claude Commands

| Command | Description |
|---------|-------------|
| `/project:init` | Initialize project based on your requirements |
| `/project:context` | Load current work context |
| `/project:next` | Recommend next task |
| `/project:done "msg"` | Mark task complete |
| `/project:standup` | Progress summary |
| `/project:module [name]` | Load module context |
| `/project:plan [feature]` | Break down feature |
| `/project:review` | Code review |
| `/project:architect [topic]` | Architecture design |
| `/project:debug [issue]` | Debug assistance |

## Documentation

| Document | Purpose |
|----------|---------|
| CLAUDE.md | Entry point for Claude |
| STATUS.md | Current development status |
| ROADMAP.md | Product roadmap |
| docs/architecture/ | System architecture |
| docs/standards/ | Code conventions |
| docs/knowledge/ | Domain knowledge |

## License

[Your License]
