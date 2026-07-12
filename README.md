# Student Feedback System

A full-stack REST API built with **Python FastAPI** (backend) and **React + Vite** (frontend), submitted as an examiner demo project.

---

## Tech Stack

### Backend
| Technology | Version | Role |
|---|---|---|
| Python | 3.11+ | Runtime |
| FastAPI | 0.115 | REST API framework |
| SQLAlchemy | 2.x | ORM (sync engine) |
| Pydantic | v2 | Request / response validation |
| PostgreSQL | psycopg2-binary | Relational database |
| Uvicorn | ASGI | Application server |

### Frontend
| Technology | Version | Role |
|---|---|---|
| React | 18 | UI framework |
| Vite | 5.x | Build tool + dev server |
| TypeScript | 5.x | Type-safe JavaScript |
| shadcn/ui + Tailwind CSS | v4 | UI components + styling |
| TanStack React Query | v5 | Server-state data fetching |
| Recharts | 2.x | Charts and data visualisation |
| Orval | v8 | OpenAPI → typed React Query hooks codegen |
| Wouter | 3.x | Client-side routing |

---

## Project Structure

```
.
├── artifacts/
│   ├── api-server/          # Python FastAPI backend
│   │   ├── main.py          # App entry point, CORS, router registration
│   │   ├── seed.py          # Demo data seeder
│   │   ├── requirements.txt
│   │   └── app/
│   │       ├── models.py    # SQLAlchemy ORM models
│   │       ├── schemas.py   # Pydantic v2 schemas
│   │       ├── deps.py      # DB session dependency
│   │       └── routers/
│   │           ├── students.py
│   │           ├── courses.py
│   │           ├── feedback.py
│   │           └── health.py
│   └── feedback-app/        # React + Vite frontend
│       └── src/
│           ├── pages/       # Dashboard, Courses, Students, Feedback, Submit
│           └── App.tsx
├── lib/
│   ├── api-spec/            # OpenAPI spec + Orval codegen config
│   ├── api-client-react/    # Generated React Query hooks
│   └── api-zod/             # Generated Zod schemas
└── README.md
```

---

## Data Models

| Model | Key Fields |
|---|---|
| **Student** | id, name, email (unique), student_number (unique), department |
| **Course** | id, code (unique), name, instructor, semester, year |
| **FeedbackCategory** | id, name (unique), description |
| **Feedback** | id, student_id, course_id, category_id, rating (1–5), title, comment, sentiment, anonymous |

---

## API Endpoints

### Health
- `GET /api/healthz`

### Students — `/api/v1/students`
- `GET /` — list with search, sort, pagination
- `POST /` — create student
- `GET /{id}` / `PUT /{id}` / `DELETE /{id}`
- `GET /{id}/feedback` — feedback by student (filterable)

### Courses — `/api/v1/courses`
- `GET /` — list with search, semester/year filter, sort, pagination
- `POST /` — create course
- `GET /{id}` / `PUT /{id}` / `DELETE /{id}`
- `GET /{id}/stats` — per-course analytics (avg rating, sentiment, rating distribution)
- `GET /{id}/feedback` — feedback for course (filterable)

### Feedback — `/api/v1/feedback`
- `GET /` — list with filters (course_id, student_id, rating, sentiment, category_id), sort, pagination
- `POST /` — submit feedback
- `GET /{id}` / `PUT /{id}` / `DELETE /{id}`
- `GET /stats` — global analytics (sentiment distribution, rating distribution, top courses)
- `GET /categories` / `POST /categories`
- `GET /categories/{id}` / `PUT /categories/{id}` / `DELETE /categories/{id}`

---

## INPUT — Submitting Feedback

```bash
curl -X POST http://localhost:8000/api/v1/feedback \
  -H "Content-Type: application/json" \
  -d '{
    "student_id": 1,
    "course_id": 2,
    "category_id": 1,
    "rating": 5,
    "title": "Great lecture!",
    "comment": "Very clear explanations.",
    "sentiment": "positive",
    "anonymous": false
  }'
```

**Response — 201 Created:**
```json
{
  "id": 30,
  "student_id": 1,
  "course_id": 2,
  "rating": 5,
  "sentiment": "positive",
  "title": "Great lecture!",
  "created_at": "2026-07-12T10:30:00Z"
}
```

---

## OUTPUT — Querying Feedback

```bash
curl "http://localhost:8000/api/v1/feedback?course_id=2&sentiment=positive&sort_by=rating&sort_order=desc"
```

**Response — 200 OK:**
```json
{
  "total": 6,
  "page": 1,
  "page_size": 20,
  "pages": 1,
  "items": [
    { "id": 12, "rating": 5, "title": "Great!", "sentiment": "positive" }
  ]
}
```

---

## Analytics

```bash
curl http://localhost:8000/api/v1/feedback/stats
```

```json
{
  "total_feedback": 29,
  "average_rating": 4.1,
  "recent_count": 12,
  "sentiment_distribution": { "positive": 21, "neutral": 6, "negative": 3 },
  "rating_distribution": { "5": 12, "4": 9, "3": 5, "2": 2, "1": 1 },
  "top_courses": [ ... ]
}
```

---

## How to Run (VS Code)

### Requirements
- Python 3.11+
- Node.js 20+
- pnpm 9+

### Backend

```bash
cd artifacts/api-server
pip install -r requirements.txt
uvicorn main:app --host 0.0.0.0 --port 8000 --reload
```

Seed demo data (5 courses, 8 students, 29 feedback entries):
```bash
python seed.py
```

- API: http://localhost:8000
- Swagger UI: http://localhost:8000/api/docs
- ReDoc: http://localhost:8000/api/redoc

### Frontend

```bash
pnpm install
pnpm --filter @workspace/feedback-app run dev
```

Frontend: http://localhost:5173

### Regenerate API client (after backend changes)

```bash
pnpm --filter @workspace/api-spec run codegen
```

---

## Frontend Pages

| Page | Description |
|---|---|
| Dashboard | Global stats, top courses by avg rating, sentiment chart (Recharts) |
| Courses List | Paginated course grid with search and semester filter |
| Course Detail | Per-course analytics — rating bar chart, feedback list |
| Students List | Paginated student table with search |
| Student Detail | Student profile + full feedback history |
| Feedback Inbox | All feedback with filters by course, sentiment, rating, category |
| Submit Feedback | Validated form — Zod + Pydantic double-validation |

---

## Validation

Bad input is rejected at two layers:
- **Frontend** — Zod schema (generated by Orval from OpenAPI spec)
- **Backend** — Pydantic v2 (returns `422 Unprocessable Entity` with field-level error messages)

---

## Author

GitHub: [jatinsrivastav406-cmd](https://github.com/jatinsrivastav406-cmd)
