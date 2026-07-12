"""
Student Feedback API — Entry point
"""
import os
from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from sqlalchemy import text

from app.database import engine, Base
from app.routers import health, students, courses, feedback


_COMPOSITE_INDEXES = [
    "CREATE INDEX IF NOT EXISTS ix_courses_semester_year ON courses (semester, year)",
    "CREATE INDEX IF NOT EXISTS ix_feedbacks_course_rating ON feedbacks (course_id, rating)",
    "CREATE INDEX IF NOT EXISTS ix_feedbacks_created_at ON feedbacks (created_at)",
]


@asynccontextmanager
async def lifespan(app: FastAPI):
    # Create tables (checkfirst=True skips existing tables)
    Base.metadata.create_all(bind=engine, checkfirst=True)
    # Create composite indexes idempotently via IF NOT EXISTS
    with engine.begin() as conn:
        for sql in _COMPOSITE_INDEXES:
            conn.execute(text(sql))
    yield


app = FastAPI(
    title="Student Feedback API",
    description="Scalable REST API for collecting and managing student feedback on courses.",
    version="1.0.0",
    docs_url="/api/docs",
    redoc_url="/api/redoc",
    openapi_url="/api/openapi.json",
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Routers
app.include_router(health.router, prefix="/api")
app.include_router(students.router, prefix="/api/v1")
app.include_router(courses.router, prefix="/api/v1")
app.include_router(feedback.router, prefix="/api/v1")
