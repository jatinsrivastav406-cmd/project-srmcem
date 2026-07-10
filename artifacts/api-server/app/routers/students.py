"""
Student management endpoints.
"""
from typing import Optional
from math import ceil

from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlalchemy.orm import Session
from sqlalchemy.exc import IntegrityError

from app import models, schemas
from app.deps import get_db

router = APIRouter(prefix="/students", tags=["Students"])


@router.get("", response_model=schemas.StudentListResponse, summary="List students")
def list_students(
    page: int = Query(1, ge=1),
    page_size: int = Query(20, ge=1, le=100),
    department: Optional[str] = Query(None),
    search: Optional[str] = Query(None, description="Search by name or email"),
    db: Session = Depends(get_db),
):
    q = db.query(models.Student)
    if department:
        q = q.filter(models.Student.department.ilike(f"%{department}%"))
    if search:
        term = f"%{search}%"
        q = q.filter(
            models.Student.name.ilike(term) | models.Student.email.ilike(term)
        )
    total = q.count()
    items = q.order_by(models.Student.id).offset((page - 1) * page_size).limit(page_size).all()
    return schemas.StudentListResponse(
        total=total,
        page=page,
        page_size=page_size,
        pages=ceil(total / page_size) if total else 0,
        items=items,
    )


@router.post("", response_model=schemas.StudentRead, status_code=status.HTTP_201_CREATED, summary="Create a student")
def create_student(payload: schemas.StudentCreate, db: Session = Depends(get_db)):
    student = models.Student(**payload.model_dump())
    db.add(student)
    try:
        db.commit()
        db.refresh(student)
    except IntegrityError:
        db.rollback()
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="A student with that email or student number already exists.",
        )
    return student


@router.get("/{student_id}", response_model=schemas.StudentRead, summary="Get a student")
def get_student(student_id: int, db: Session = Depends(get_db)):
    student = db.query(models.Student).filter(models.Student.id == student_id).first()
    if not student:
        raise HTTPException(status_code=404, detail="Student not found.")
    return student


@router.put("/{student_id}", response_model=schemas.StudentRead, summary="Update a student")
def update_student(student_id: int, payload: schemas.StudentUpdate, db: Session = Depends(get_db)):
    student = db.query(models.Student).filter(models.Student.id == student_id).first()
    if not student:
        raise HTTPException(status_code=404, detail="Student not found.")
    for field, value in payload.model_dump(exclude_unset=True).items():
        setattr(student, field, value)
    try:
        db.commit()
        db.refresh(student)
    except IntegrityError:
        db.rollback()
        raise HTTPException(status_code=409, detail="Email or student number conflict.")
    return student


@router.delete("/{student_id}", status_code=status.HTTP_204_NO_CONTENT, summary="Delete a student")
def delete_student(student_id: int, db: Session = Depends(get_db)):
    student = db.query(models.Student).filter(models.Student.id == student_id).first()
    if not student:
        raise HTTPException(status_code=404, detail="Student not found.")
    db.delete(student)
    db.commit()


@router.get("/{student_id}/feedback", response_model=schemas.FeedbackListResponse, summary="Feedback by student")
def student_feedback(
    student_id: int,
    page: int = Query(1, ge=1),
    page_size: int = Query(20, ge=1, le=100),
    db: Session = Depends(get_db),
):
    if not db.query(models.Student).filter(models.Student.id == student_id).first():
        raise HTTPException(status_code=404, detail="Student not found.")
    q = db.query(models.Feedback).filter(models.Feedback.student_id == student_id)
    total = q.count()
    items = q.order_by(models.Feedback.created_at.desc()).offset((page - 1) * page_size).limit(page_size).all()
    return schemas.FeedbackListResponse(
        total=total, page=page, page_size=page_size,
        pages=ceil(total / page_size) if total else 0,
        items=items,
    )
