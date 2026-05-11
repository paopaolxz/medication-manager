"""
Pydantic schemas - 定义API请求/响应模型
"""
from pydantic import BaseModel, Field
from typing import Optional, List
from datetime import datetime

# ============ User Schemas ============

class UserBase(BaseModel):
    phone: str
    nickname: Optional[str] = None

class UserCreate(UserBase):
    password: str

class UserLogin(BaseModel):
    phone: str
    password: str

class UserUpdate(BaseModel):
    nickname: Optional[str] = None
    language: Optional[str] = None
    voice_speed: Optional[float] = None
    avatar: Optional[str] = None

class UserResponse(UserBase):
    id: int
    language: str = "zh-CN"
    voice_speed: float = 0.75
    created_at: datetime

    class Config:
        from_attributes = True

class Token(BaseModel):
    access_token: str
    token_type: str = "bearer"

# ============ Medication Schemas ============

class MedicationBase(BaseModel):
    name: str
    dosage: str
    form: Optional[str] = None
    manufacturer: Optional[str] = None

class MedicationCreate(MedicationBase):
    times: List[str]
    frequency: str
    notes: Optional[str] = None

class MedicationUpdate(BaseModel):
    name: Optional[str] = None
    dosage: Optional[str] = None
    form: Optional[str] = None
    times: Optional[List[str]] = None
    frequency: Optional[str] = None
    notes: Optional[str] = None

class MedicationResponse(MedicationBase):
    id: int
    user_id: int
    shape_type: Optional[str] = None
    color: Optional[str] = None
    is_active: bool = True
    created_at: datetime

    class Config:
        from_attributes = True

# ============ Reminder Schemas ============

class ReminderCreate(BaseModel):
    medication_id: int
    time: str
    repeat_type: str = "daily"
    days_of_week: Optional[List[int]] = None

class ReminderResponse(BaseModel):
    id: int
    medication_id: int
    time: str
    repeat_type: str
    is_enabled: bool = True
    voice_enabled: bool = True

    class Config:
        from_attributes = True

class ReminderConfirm(BaseModel):
    status: str = "taken"  # taken, skipped, postponed
    actual_time: Optional[datetime] = None
    notes: Optional[str] = None

# ============ Shape Recognition Schemas ============

class ShapeRecognitionResult(BaseModel):
    shape: str
    confidence: float
    color: Optional[str] = None
    features: Optional[dict] = None
    bounding_box: Optional[dict] = None

class ShapeMatchResult(BaseModel):
    medication_id: int
    name: str
    confidence: float

# ============ Tracking Schemas ============

class ChangeLogEntry(BaseModel):
    id: int
    entity_type: str
    entity_id: int
    action: str
    field_name: Optional[str] = None
    old_value: Optional[str] = None
    new_value: Optional[str] = None
    created_at: datetime

    class Config:
        from_attributes = True

class VersionSnapshot(BaseModel):
    id: int
    entity_type: str
    entity_id: int
    version_number: int
    change_summary: Optional[str] = None
    created_at: datetime

    class Config:
        from_attributes = True

# ============ Common Response ============

class PaginatedResponse(BaseModel):
    items: List
    total: int
    page: int
    page_size: int

class ApiResponse(BaseModel):
    code: int = 0
    message: str = "success"
    data: Optional[dict] = None
