"""
Feedback CRUD + aggregate stats endpoints.
"""
from datetime import datetime, timedelta
from math import ceil
from typing import Optional, Literal

from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlalchemy.orm import Session
from sqlalchemy import func
from sqlalchemy.exc import IntegrityError

from app import models, schemas
from app.deps import get_db

router = APIRouter(prefix="/feedback", tags=["Feedback"])

SentimentQuery = Optional[Literal["positive", "neutral", "negative"]]


# ──────────────────────────────────────────────
#  Categories sub-resource
# ──────────────────────────────────────────────

@router.get(
    "/categories",
    response_model=list[schemas.FeedbackCategoryRead],
    summary="List feedback categories",
)
def list_categories(db: Session = Depends(get_db)):
    return db.query(models.FeedbackCategory).order_by(models.FeedbackCategory.name).all()


@router.post(
    "/categories",
    response_model=schemas.FeedbackCategoryRead,
    status_code=status.HTTP_201_CREATED,
    summary="Create a feedback category",
)
def create_category(payload: schemas.FeedbackCategoryCreate, db: Session = Depends(get_db)):
    cat = models.FeedbackCategory(**payload.model_dump())
    db.add(cat)
    try:
        db.commit()
        db.refresh(cat)
    except IntegrityError:
        db.rollback()
        raise HTTPException(status_code=409, detail="Category name already exists.")
    return cat


@router.get(
    "/categories/{category_id}",
    response_model=schemas.FeedbackCategoryRead,
    summary="Get a feedback category",
)
def get_category(category_id: int, db: Session = Depends(get_db)):
    cat = db.query(models.FeedbackCategory).filter(models.FeedbackCategory.id == category_id).first()
    if not cat:
        raise HTTPException(status_code=404, detail="Category not found.")
    return cat


@router.put(
    "/categories/{category_id}",
    response_model=schemas.FeedbackCategoryRead,
    summary="Update a feedback category",
)
def update_category(
    category_id: int,
    payload: schemas.FeedbackCategoryUpdate,
    db: Session = Depends(get_db),
):
    cat = db.query(models.FeedbackCategory).filter(models.FeedbackCategory.id == category_id).first()
    if not cat:
        raise HTTPException(status_code=404, detail="Category not found.")
    for field, value in payload.model_dump(exclude_unset=True).items():
        setattr(cat, field, value)
    try:
        db.commit()
        db.refresh(cat)
    except IntegrityError:
        db.rollback()
        raise HTTPException(status_code=409, detail="Category name already exists.")
    return cat


@router.delete(
    "/categories/{category_id}",
    status_code=status.HTTP_204_NO_CONTENT,
    summary="Delete a feedback category",
)
def delete_category(category_id: int, db: Session = Depends(get_db)):
    cat = db.query(models.FeedbackCategory).filter(models.FeedbackCategory.id == category_id).first()
    if not cat:
        raise HTTPException(status_code=404, detail="Category not found.")
    # Feedback rows keep their category_id as NULL (ondelete=SET NULL on FK)
    db.delete(cat)
    db.commit()


# ──────────────────────────────────────────────
#  Aggregate stats
# ──────────────────────────────────────────────

@router.get("/stats", response_model=schemas.FeedbackStats, summary="Aggregate feedback statistics")
def feedback_stats(db: Session = Depends(get_db)):
    agg = db.query(
        func.count(models.Feedback.id).label("total"),
        func.avg(models.Feedback.rating).label("avg"),
    ).first()

    # Rating distribution
    dist_rows = (
        db.query(models.Feedback.rating, func.count(models.Feedback.id))
        .group_by(models.Feedback.rating)
        .all()
    )
    dist = {str(r): c for r, c in dist_rows}

    # Sentiment distribution
    sentiment_rows = (
        db.query(models.Feedback.sentiment, func.count(models.Feedback.id))
        .filter(models.Feedback.sentiment.isnot(None))
        .group_by(models.Feedback.sentiment)
        .all()
    )
    sentiment_dist: dict = {"positive": 0, "neutral": 0, "negative": 0}
    for s, c in sentiment_rows:
        if s in sentiment_dist:
            sentiment_dist[s] = c

    # By category (only categories that have at least one feedback)
    cat_rows = (
        db.query(
            models.FeedbackCategory.name,
            func.count(models.Feedback.id).label("count"),
            func.avg(models.Feedback.rating).label("avg"),
        )
        .join(models.Feedback, models.Feedback.category_id == models.FeedbackCategory.id)
        .group_by(models.FeedbackCategory.name)
        .order_by(func.count(models.Feedback.id).desc())
        .all()
    )
    by_category = [
        {
            "category": row.name,
            "count": row.count,
            "average_rating": round(float(row.avg), 2) if row.avg else None,
        }
        for row in cat_rows
    ]

    # Top 5 courses by average rating (minimum 1 feedback)
    top_courses_rows = (
        db.query(
            models.Course.id,
            models.Course.code,
            models.Course.name,
            func.count(models.Feedback.id).label("count"),
            func.avg(models.Feedback.rating).label("avg"),
        )
        .join(models.Feedback, models.Feedback.course_id == models.Course.id)
        .group_by(models.Course.id, models.Course.code, models.Course.name)
        .order_by(func.avg(models.Feedback.rating).desc())
        .limit(5)
        .all()
    )
    top_courses = [
        {
            "course_id": r.id,
            "course_code": r.code,
            "course_name": r.name,
            "feedback_count": r.count,
            "average_rating": round(float(r.avg), 2) if r.avg else None,
        }
        for r in top_courses_rows
    ]

    # Last 30 days
    since = datetime.utcnow() - timedelta(days=30)
    recent_count = (
        db.query(func.count(models.Feedback.id))
        .filter(models.Feedback.created_at >= since)
        .scalar()
    )

    return schemas.FeedbackStats(
        total_feedback=agg.total or 0,
        average_rating=round(float(agg.avg), 2) if agg.avg else None,
        rating_distribution=dist,
        sentiment_distribution=sentiment_dist,
        by_category=by_category,
        top_courses=top_courses,
        recent_feedback_count=recent_count or 0,
    )


# ──────────────────────────────────────────────
#  Feedback CRUD
# ──────────────────────────────────────────────

@router.get("", response_model=schemas.FeedbackListResponse, summary="List feedback")
def list_feedback(
    page: int = Query(1, ge=1),
    page_size: int = Query(20, ge=1, le=100),
    course_id: Optional[int] = Query(None),
    student_id: Optional[int] = Query(None),
    rating: Optional[int] = Query(None, ge=1, le=5),
    sentiment: SentimentQuery = Query(None),
    category_id: Optional[int] = Query(None),
    sort_by: Literal["created_at", "rating"] = Query("created_at"),
    sort_order: Literal["asc", "desc"] = Query("desc"),
    db: Session = Depends(get_db),
):
    q = db.query(models.Feedback)
    if course_id:
        q = q.filter(models.Feedback.course_id == course_id)
    if student_id:
        q = q.filter(models.Feedback.student_id == student_id)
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


@router.post("", response_model=schemas.FeedbackRead, status_code=status.HTTP_201_CREATED, summary="Submit feedback")
def create_feedback(payload: schemas.FeedbackCreate, db: Session = Depends(get_db)):
    if not db.query(models.Course).filter(models.Course.id == payload.course_id).first():
        raise HTTPException(status_code=404, detail="Course not found.")
    if payload.student_id is not None and not db.query(models.Student).filter(models.Student.id == payload.student_id).first():
        raise HTTPException(status_code=404, detail="Student not found.")
    if payload.category_id is not None and not db.query(models.FeedbackCategory).filter(models.FeedbackCategory.id == payload.category_id).first():
        raise HTTPException(status_code=404, detail="Feedback category not found.")

    fb = models.Feedback(**payload.model_dump())
    db.add(fb)
    try:
        db.commit()
        db.refresh(fb)
    except IntegrityError:
        db.rollback()
        raise HTTPException(status_code=409, detail="Constraint violation: check course, student, and category IDs.")
    return fb


@router.get("/{feedback_id}", response_model=schemas.FeedbackRead, summary="Get a feedback entry")
def get_feedback(feedback_id: int, db: Session = Depends(get_db)):
    fb = db.query(models.Feedback).filter(models.Feedback.id == feedback_id).first()
    if not fb:
        raise HTTPException(status_code=404, detail="Feedback not found.")
    return fb


@router.put("/{feedback_id}", response_model=schemas.FeedbackRead, summary="Update feedback")
def update_feedback(feedback_id: int, payload: schemas.FeedbackUpdate, db: Session = Depends(get_db)):
    fb = db.query(models.Feedback).filter(models.Feedback.id == feedback_id).first()
    if not fb:
        raise HTTPException(status_code=404, detail="Feedback not found.")
    if payload.category_id is not None and not db.query(models.FeedbackCategory).filter(models.FeedbackCategory.id == payload.category_id).first():
        raise HTTPException(status_code=404, detail="Feedback category not found.")
    for field, value in payload.model_dump(exclude_unset=True).items():
        setattr(fb, field, value)
    try:
        db.commit()
        db.refresh(fb)
    except IntegrityError:
        db.rollback()
        raise HTTPException(status_code=409, detail="Constraint violation updating feedback.")
    return fb


@router.delete("/{feedback_id}", status_code=status.HTTP_204_NO_CONTENT, summary="Delete feedback")
def delete_feedback(feedback_id: int, db: Session = Depends(get_db)):
    fb = db.query(models.Feedback).filter(models.Feedback.id == feedback_id).first()
    if not fb:
        raise HTTPException(status_code=404, detail="Feedback not found.")
    db.delete(fb)
    try:
        db.commit()
    except IntegrityError:
        db.rollback()
        raise HTTPException(status_code=409, detail="Cannot delete feedback due to constraint violation.")
