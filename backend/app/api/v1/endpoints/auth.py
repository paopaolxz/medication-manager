# Auth endpoint
from fastapi import APIRouter, Depends
from app.core.security import get_current_user_id

router = APIRouter()

@router.post("/refresh")
async def refresh_token(user_id: int = Depends(get_current_user_id)):
    """刷新Token"""
    pass

@router.post("/logout")
async def logout(user_id: int = Depends(get_current_user_id)):
    """登出"""
    pass
