"""
形状识别模块API
"""
from fastapi import APIRouter, Depends, UploadFile, File
from sqlalchemy.ext.asyncio import AsyncSession
from app.db.database import get_db
from app.core.security import get_current_user_id

router = APIRouter()

@router.post("/recognize")
async def recognize_shape(
    file: UploadFile = File(...),
    user_id: int = Depends(get_current_user_id),
    db: AsyncSession = Depends(get_db)
):
    """识别药品形状"""
    pass

@router.post("/batch")
async def batch_recognize(
    files: list[UploadFile] = File(...),
    user_id: int = Depends(get_current_user_id),
    db: AsyncSession = Depends(get_db)
):
    """批量识别形状"""
    pass

@router.get("/match")
async def match_drugs(
    shape_data: dict,
    user_id: int = Depends(get_current_user_id),
    db: AsyncSession = Depends(get_db)
):
    """匹配候选药品"""
    pass

@router.get("/history")
async def get_recognition_history(
    user_id: int = Depends(get_current_user_id),
    db: AsyncSession = Depends(get_db)
):
    """获取识别历史"""
    pass
