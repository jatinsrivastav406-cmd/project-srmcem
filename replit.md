# Student Feedback API

A scalable REST API for collecting and managing student feedback on courses, built with Python, FastAPI, SQLAlchemy, and PostgreSQL.

## Run & Operate

- `cd artifacts/api-server && uvicorn main:app --host 0.0.0.0 --port $PORT --reload` — run the API server
- Interactive docs: `/api/docs` (Swagger UI) and `/api/redoc`
- Required env: `DATABASE_URL` — Postgres connection string (managed by Replit)

## Stack

- Python 3.11 + FastAPI
- SQLAlchemy 2.x (sync, psycopg2-binary)
- Pydantic v2 with email-validator
- PostgreSQL
- Uvicorn (ASGI server, reload mode in dev, 4 workers in prod)

## Where things live

- `artifacts/api-server/main.py` — FastAPI app entry point, lifespan, CORS, router registration
- `artifacts/api-server/app/database.py` — SQLAlchemy engine and session factory
- `artifacts/api-server/app/models.py` — ORM models (Student, Course, FeedbackCategory, Feedback)
- `artifacts/api-server/app/schemas.py` — Pydantic v2 request/response schemas
- `artifacts/api-server/app/deps.py` — `get_db` dependency for session injection
- `artifacts/api-server/app/routers/` — Route handlers split by resource

## API Endpoints

### Health
- `GET /api/healthz` — liveness + DB connectivity check

### Students (`/api/v1/students`)
- `GET` — paginated list with `search`, `department` filters
- `POST` — create student
- `GET /{id}` — get by ID
- `PUT /{id}` — update
- `DELETE /{id}` — delete
- `GET /{id}/feedback` — all feedback submitted by a student

### Courses (`/api/v1/courses`)
- `GET` — paginated list with `search`, `semester`, `year` filters
- `POST` — create course
- `GET /{id}` — get by ID
- `PUT /{id}` — update
- `DELETE /{id}` — delete
- `GET /{id}/stats` — avg rating, rating distribution for a course
- `GET /{id}/feedback` — feedback entries for a course

### Feedback (`/api/v1/feedback`)
- `GET /categories` — list categories
- `POST /categories` — create category
- `GET /stats` — global aggregate stats (avg, distribution, top courses, by category, last 30 days)
- `GET` — paginated list with `course_id`, `student_id`, `rating`, `sentiment`, `category_id` filters
- `POST` — submit feedback (rating 1–5, optional anonymous, sentiment, category)
- `GET /{id}` — get by ID
- `PUT /{id}` — update
- `DELETE /{id}` — delete

## Architecture decisions

- **Synchronous SQLAlchemy** over asyncpg — simpler driver, adequate for this scale; connection pool (size=10, overflow=20) handles concurrency.
- **Lifespan-based schema init** — `create_all(checkfirst=True)` + raw `CREATE INDEX IF NOT EXISTS` SQL avoids duplicate-object errors on hot-reload.
- **Composite indexes as raw SQL** — SQLAlchemy's `create_all(checkfirst=True)` skips existing tables but re-runs `__table_args__` indexes; raw `IF NOT EXISTS` SQL is the safe alternative.
- **Anonymous feedback** — `student_id` is nullable so students can submit without being identified; the `anonymous` flag signals intent to consuming clients.
- **FK validation before commit** — explicit 404 responses for missing course/student/category before hitting DB constraints, giving clean 4xx errors instead of 500s.

## User preferences

_Populate as you build — explicit user instructions worth remembering across sessions._

## Gotchas

- `DATABASE_URL` must be set; the app raises `RuntimeError` at startup if missing.
- Composite indexes (`ix_courses_semester_year`, `ix_feedbacks_course_rating`, `ix_feedbacks_created_at`) are created in the lifespan with raw `IF NOT EXISTS` SQL — do not add them back to `__table_args__`.
- Do not run pnpm commands for this artifact; it is a pure Python service.
