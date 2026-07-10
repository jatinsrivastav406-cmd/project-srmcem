"""
SQLAlchemy ORM models for the Student Feedback API.
"""
from datetime import datetime

from sqlalchemy import (
    Column, Integer, String, Text, Float, Boolean,
    ForeignKey, DateTime, CheckConstraint, Index,
)
from sqlalchemy.orm import relationship

from app.database import Base


class Student(Base):
    __tablename__ = "students"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(200), nullable=False)
    email = Column(String(320), unique=True, nullable=False, index=True)
    student_number = Column(String(50), unique=True, nullable=True, index=True)
    department = Column(String(200), nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow, nullable=False)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow, nullable=False)

    feedbacks = relationship("Feedback", back_populates="student", cascade="all, delete-orphan")

    def __repr__(self):
        return f"<Student id={self.id} email={self.email!r}>"


class Course(Base):
    __tablename__ = "courses"

    id = Column(Integer, primary_key=True, index=True)
    code = Column(String(50), unique=True, nullable=False, index=True)
    name = Column(String(300), nullable=False)
    instructor = Column(String(200), nullable=True)
    description = Column(Text, nullable=True)
    semester = Column(String(50), nullable=True)
    year = Column(Integer, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow, nullable=False)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow, nullable=False)

    feedbacks = relationship("Feedback", back_populates="course", cascade="all, delete-orphan")

    __table_args__ = ()

    def __repr__(self):
        return f"<Course id={self.id} code={self.code!r}>"


class FeedbackCategory(Base):
    __tablename__ = "feedback_categories"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(100), unique=True, nullable=False, index=True)
    description = Column(Text, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow, nullable=False)

    feedbacks = relationship("Feedback", back_populates="category")

    def __repr__(self):
        return f"<FeedbackCategory id={self.id} name={self.name!r}>"


class Feedback(Base):
    __tablename__ = "feedbacks"

    id = Column(Integer, primary_key=True, index=True)
    student_id = Column(Integer, ForeignKey("students.id", ondelete="CASCADE"), nullable=True)
    course_id = Column(Integer, ForeignKey("courses.id", ondelete="CASCADE"), nullable=False, index=True)
    category_id = Column(Integer, ForeignKey("feedback_categories.id", ondelete="SET NULL"), nullable=True, index=True)
    rating = Column(Integer, nullable=False)
    title = Column(String(300), nullable=True)
    comment = Column(Text, nullable=True)
    anonymous = Column(Boolean, default=False, nullable=False)
    sentiment = Column(String(20), nullable=True)   # positive / neutral / negative
    created_at = Column(DateTime, default=datetime.utcnow, nullable=False, index=True)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow, nullable=False)

    student = relationship("Student", back_populates="feedbacks")
    course = relationship("Course", back_populates="feedbacks")
    category = relationship("FeedbackCategory", back_populates="feedbacks")

    __table_args__ = (
        CheckConstraint("rating >= 1 AND rating <= 5", name="ck_feedback_rating"),
        CheckConstraint(
            "sentiment IN ('positive', 'neutral', 'negative') OR sentiment IS NULL",
            name="ck_feedback_sentiment",
        ),
    )

    def __repr__(self):
        return f"<Feedback id={self.id} course_id={self.course_id} rating={self.rating}>"
