"""
Course management endpoints.
"""
from math import ceil
from typing import Optional, Literal

from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlalchemy.orm import Session
from sqlalchemy.exc import IntegrityError
from sqlalchemy import func

from app import models, schemas
from app.deps import get_db

router = APIRouter(prefix="/courses", tags=["Courses"])

SentimentQuery = Optional[Literal["positive", "neutral", "negative"]]


@router.get("", response_model=schemas.CourseListResponse, summary="List courses")
def list_courses(
    page: int = Query(1, ge=1),
    page_size: int = Query(20, ge=1, le=100),
    semester: Optional[str] = Query(None),
    year: Optional[int] = Query(None),
    search: Optional[str] = Query(None, description="Search by code or name"),
    sort_by: Literal["code", "name", "year", "created_at"] = Query("code"),
    sort_order: Literal["asc", "desc"] = Query("asc"),
    db: Session = Depends(get_db),
):
    q = db.query(models.Course)
    if semester:
        q = q.filter(models.Course.semester.ilike(f"%{semester}%"))
    if year:
        q = q.filter(models.Course.year == year)
    if search:
        term = f"%{search}%"
        q = q.filter(
            models.Course.code.ilike(term) | models.Course.name.ilike(term)
        )
    col = getattr(models.Course, sort_by)
    q = q.order_by(col.asc() if sort_order == "asc" else col.desc())
    total = q.count()
    items = q.offset((page - 1) * page_size).limit(page_size).all()
    return schemas.CourseListResponse(
        total=total, page=page, page_size=page_size,
        pages=ceil(total / page_size) if total else 0,
        items=items,
    )


@router.post("", response_model=schemas.CourseRead, status_code=status.HTTP_201_CREATED, summary="Create a course")
def create_course(payload: schemas.CourseCreate, db: Session = Depends(get_db)):
    course = models.Course(**payload.model_dump())
    db.add(course)
    try:
        db.commit()
        db.refresh(course)
    except IntegrityError:
        db.rollback()
        raise HTTPException(status_code=409, detail="A course with that code already exists.")
    return course


@router.get("/{course_id}", response_model=schemas.CourseRead, summary="Get a course")
def get_course(course_id: int, db: Session = Depends(get_db)):
    course = db.query(models.Course).filter(models.Course.id == course_id).first()
    if not course:
        raise HTTPException(status_code=404, detail="Course not found.")
    return course


@router.put("/{course_id}", response_model=schemas.CourseRead, summary="Update a course")
def update_course(course_id: int, payload: schemas.CourseUpdate, db: Session = Depends(get_db)):
    course = db.query(models.Course).filter(models.Course.id == course_id).first()
    if not course:
        raise HTTPException(status_code=404, detail="Course not found.")
    for field, value in payload.model_dump(exclude_unset=True).items():
        setattr(course, field, value)
    try:
        db.commit()
        db.refresh(course)
    except IntegrityError:
        db.rollback()
        raise HTTPException(status_code=409, detail="Course code conflict.")
    return course


@router.delete("/{course_id}", status_code=status.HTTP_204_NO_CONTENT, summary="Delete a course")
def delete_course(course_id: int, db: Session = Depends(get_db)):
    course = db.query(models.Course).filter(models.Course.id == course_id).first()
    if not course:
        raise HTTPException(status_code=404, detail="Course not found.")
    db.delete(course)
    db.commit()


@router.get("/{course_id}/stats", response_model=schemas.CourseStats, summary="Stats for a course")
def course_stats(course_id: int, db: Session = Depends(get_db)):
    course = db.query(models.Course).filter(models.Course.id == course_id).first()
    if not course:
        raise HTTPException(status_code=404, detail="Course not found.")

    agg = (
        db.query(
            func.count(models.Feedback.id).label("count"),
            func.avg(models.Feedback.rating).label("avg"),
        )
        .filter(models.Feedback.course_id == course_id)
        .first()
    )

    dist_rows = (
        db.query(models.Feedback.rating, func.count(models.Feedback.id))
        .filter(models.Feedback.course_id == course_id)
        .group_by(models.Feedback.rating)
        .all()
    )
    dist = {str(r): c for r, c in dist_rows}

    sentiment_rows = (
        db.query(models.Feedback.sentiment, func.count(models.Feedback.id))
        .filter(
            models.Feedback.course_id == course_id,
            models.Feedback.sentiment.isnot(None),
        )
        .group_by(models.Feedback.sentiment)
        .all()
    )
    sentiment_dist: dict = {"positive": 0, "neutral": 0, "negative": 0}
    for s, c in sentiment_rows:
        if s in sentiment_dist:
            sentiment_dist[s] = c

    return schemas.CourseStats(
        course_id=course.id,
        course_code=course.code,
        course_name=course.name,
        feedback_count=agg.count or 0,
        average_rating=round(float(agg.avg), 2) if agg.avg else None,
        rating_distribution=dist,
        sentiment_distribution=sentiment_dist,
    )


@router.get("/{course_id}/feedback", response_model=schemas.FeedbackListResponse, summary="Feedback for a course")
def course_feedback(
    course_id: int,
    page: int = Query(1, ge=1),
    page_size: int = Query(20, ge=1, le=100),
    rating: Optional[int] = Query(None, ge=1, le=5),
    sentiment: SentimentQuery = Query(None),
    category_id: Optional[int] = Query(None),
    sort_by: Literal["created_at", "rating"] = Query("created_at"),
    sort_order: Literal["asc", "desc"] = Query("desc"),
    db: Session = Depends(get_db),
):
    if not db.query(models.Course).filter(models.Course.id == course_id).first():
        raise HTTPException(status_code=404, detail="Course not found.")
    q = db.query(models.Feedback).filter(models.Feedback.course_id == course_id)
    if rating:
        q = q.filter(models.Feedback.rating == rating)
    if sentiment:
        q = q.filter(models.Feedback.sentiment == sentiment)
    if category_id:
        q = q.filter(models.Feedback.category_id == category_id)
    col = getattr(models.Feedback, sort_by)
    q = q.order_by(col.asc() if sort_order == "asc" else col.desc())
    total = q.count()
    items = q.offset((page - 1) * page_size).limit(page_size).all()
    return schemas.FeedbackListResponse(
        total=total, page=page, page_size=page_size,
        pages=ceil(total / page_size) if total else 0,
        items=items,
    )
