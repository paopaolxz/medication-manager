"""
处方管理模块API
"""
from fastapi import APIRouter, Depends, UploadFile, File
from sqlalchemy.ext.asyncio import AsyncSession
from app.db.database import get_db
from app.core.security import get_current_user_id

router = APIRouter()

@router.post("/upload")
async def upload_prescription(
    file: UploadFile = File(...),
    user_id: int = Depends(get_current_user_id),
    db: AsyncSession = Depends(get_db)
):
    """上传处方图片"""
    pass

@router.post("/parse")
async def parse_prescription(
    prescription_id: int,
    user_id: int = Depends(get_current_user_id),
    db: AsyncSession = Depends(get_db)
):
    """解析处方"""
    pass

@router.get("/{prescription_id}")
async def get_prescription(
    prescription_id: int,
    user_id: int = Depends(get_current_user_id),
    db: AsyncSession = Depends(get_db)
):
    """获取处方详情"""
    pass

@router.post("/{prescription_id}/confirm")
async def confirm_parsed_prescription(
    prescription_id: int,
    user_id: int = Depends(get_current_user_id),
    db: AsyncSession = Depends(get_db)
):
    """确认解析结果并添加药品"""
    pass
