"""
Pydantic v2 schemas for request/response validation.
"""
from datetime import datetime
from typing import Optional, List, Literal

from pydantic import BaseModel, EmailStr, Field, ConfigDict


# ──────────────────────────────────────────────
#  Shared helpers
# ──────────────────────────────────────────────

SentimentLiteral = Optional[Literal["positive", "neutral", "negative"]]


class PaginatedResponse(BaseModel):
    total: int
    page: int
    page_size: int
    pages: int


# ──────────────────────────────────────────────
#  Student
# ──────────────────────────────────────────────

class StudentBase(BaseModel):
    name: str = Field(..., min_length=1, max_length=200)
    email: EmailStr
    student_number: Optional[str] = Field(None, max_length=50)
    department: Optional[str] = Field(None, max_length=200)


class StudentCreate(StudentBase):
    pass


class StudentUpdate(BaseModel):
    name: Optional[str] = Field(None, min_length=1, max_length=200)
    email: Optional[EmailStr] = None
    student_number: Optional[str] = Field(None, max_length=50)
    department: Optional[str] = Field(None, max_length=200)


class StudentRead(StudentBase):
    model_config = ConfigDict(from_attributes=True)

    id: int
    created_at: datetime
    updated_at: datetime


class StudentListResponse(PaginatedResponse):
    items: List[StudentRead]


# ──────────────────────────────────────────────
#  Course
# ──────────────────────────────────────────────

class CourseBase(BaseModel):
    code: str = Field(..., min_length=1, max_length=50)
    name: str = Field(..., min_length=1, max_length=300)
    instructor: Optional[str] = Field(None, max_length=200)
    description: Optional[str] = None
    semester: Optional[str] = Field(None, max_length=50)
    year: Optional[int] = Field(None, ge=2000, le=2100)


class CourseCreate(CourseBase):
    pass


class CourseUpdate(BaseModel):
    code: Optional[str] = Field(None, min_length=1, max_length=50)
    name: Optional[str] = Field(None, min_length=1, max_length=300)
    instructor: Optional[str] = Field(None, max_length=200)
    description: Optional[str] = None
    semester: Optional[str] = Field(None, max_length=50)
    year: Optional[int] = Field(None, ge=2000, le=2100)


class CourseRead(CourseBase):
    model_config = ConfigDict(from_attributes=True)

    id: int
    created_at: datetime
    updated_at: datetime


class CourseStats(BaseModel):
    course_id: int
    course_code: str
    course_name: str
    feedback_count: int
    average_rating: Optional[float]
    rating_distribution: dict
    sentiment_distribution: dict


class CourseListResponse(PaginatedResponse):
    items: List[CourseRead]


# ──────────────────────────────────────────────
#  Feedback Category
# ──────────────────────────────────────────────

class FeedbackCategoryBase(BaseModel):
    name: str = Field(..., min_length=1, max_length=100)
    description: Optional[str] = None


class FeedbackCategoryCreate(FeedbackCategoryBase):
    pass


class FeedbackCategoryUpdate(BaseModel):
    name: Optional[str] = Field(None, min_length=1, max_length=100)
    description: Optional[str] = None


class FeedbackCategoryRead(FeedbackCategoryBase):
    model_config = ConfigDict(from_attributes=True)

    id: int
    created_at: datetime


# ──────────────────────────────────────────────
#  Feedback
# ──────────────────────────────────────────────

class FeedbackBase(BaseModel):
    course_id: int
    rating: int = Field(..., ge=1, le=5, description="Rating from 1 (poor) to 5 (excellent)")
    title: Optional[str] = Field(None, max_length=300)
    comment: Optional[str] = None
    anonymous: bool = False
    sentiment: SentimentLiteral = None
    category_id: Optional[int] = None


class FeedbackCreate(FeedbackBase):
    student_id: Optional[int] = None


class FeedbackUpdate(BaseModel):
    rating: Optional[int] = Field(None, ge=1, le=5)
    title: Optional[str] = Field(None, max_length=300)
    comment: Optional[str] = None
    sentiment: SentimentLiteral = None
    category_id: Optional[int] = None


class FeedbackRead(FeedbackBase):
    model_config = ConfigDict(from_attributes=True)

    id: int
    student_id: Optional[int]
    created_at: datetime
    updated_at: datetime
    category: Optional[FeedbackCategoryRead] = None


class FeedbackListResponse(PaginatedResponse):
    items: List[FeedbackRead]


# ──────────────────────────────────────────────
#  Stats
# ──────────────────────────────────────────────

class FeedbackStats(BaseModel):
    total_feedback: int
    average_rating: Optional[float]
    rating_distribution: dict        # {"1": n, "2": n, …}
    sentiment_distribution: dict     # {"positive": n, "neutral": n, "negative": n}
    by_category: List[dict]
    top_courses: List[dict]
    recent_feedback_count: int       # last 30 days
