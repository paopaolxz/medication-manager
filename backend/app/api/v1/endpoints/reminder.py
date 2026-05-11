"""
提醒管理模块API
"""
from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession
from app.db.database import get_db
from app.core.security import get_current_user_id

router = APIRouter()

@router.get("/today")
async def get_today_reminders(
    user_id: int = Depends(get_current_user_id),
    db: AsyncSession = Depends(get_db)
):
    """获取今日提醒"""
    pass

@router.get("/")
async def list_reminders(
    user_id: int = Depends(get_current_user_id),
    db: AsyncSession = Depends(get_db)
):
    """获取提醒列表"""
    pass

@router.post("/")
async def create_reminder(
    user_id: int = Depends(get_current_user_id),
    db: AsyncSession = Depends(get_db)
):
    """创建提醒"""
    pass

@router.post("/{reminder_id}/confirm")
async def confirm_reminder(
    reminder_id: int,
    user_id: int = Depends(get_current_user_id),
    db: AsyncSession = Depends(get_db)
):
    """确认服药"""
    pass

@router.post("/{reminder_id}/snooze")
async def snooze_reminder(
    reminder_id: int,
    user_id: int = Depends(get_current_user_id),
    db: AsyncSession = Depends(get_db)
):
    """稍后提醒"""
    pass
