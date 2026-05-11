"""
药品管理模块API
"""
from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession
from app.db.database import get_db
from app.core.security import get_current_user_id

router = APIRouter()

@router.get("/")
async def list_medications(
    user_id: int = Depends(get_current_user_id),
    db: AsyncSession = Depends(get_db)
):
    """获取药品列表"""
    pass

@router.post("/")
async def create_medication(
    user_id: int = Depends(get_current_user_id),
    db: AsyncSession = Depends(get_db)
):
    """创建药品"""
    pass

@router.get("/{medication_id}")
async def get_medication(
    medication_id: int,
    user_id: int = Depends(get_current_user_id),
    db: AsyncSession = Depends(get_db)
):
    """获取药品详情"""
    pass

@router.put("/{medication_id}")
async def update_medication(
    medication_id: int,
    user_id: int = Depends(get_current_user_id),
    db: AsyncSession = Depends(get_db)
):
    """更新药品"""
    pass

@router.delete("/{medication_id}")
async def delete_medication(
    medication_id: int,
    user_id: int = Depends(get_current_user_id),
    db: AsyncSession = Depends(get_db)
):
    """删除药品"""
    pass
