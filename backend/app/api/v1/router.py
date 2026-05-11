# API v1 路由聚合
from fastapi import APIRouter
from app.api.v1 import endpoints

router = APIRouter()

# 注册各模块路由
router.include_router(endpoints.user.router, prefix="/users", tags=["用户管理"])
router.include_router(endpoints.medication.router, prefix="/medications", tags=["药品管理"])
router.include_router(endpoints.reminder.router, prefix="/reminders", tags=["提醒管理"])
router.include_router(endpoints.prescription.router, prefix="/prescriptions", tags=["处方管理"])
router.include_router(endpoints.shape.router, prefix="/shapes", tags=["形状识别"])
router.include_router(endpoints.tracking.router, prefix="/tracking", tags=["变更追踪"])
router.include_router(endpoints.i18n.router, prefix="/i18n", tags=["多语言"])
router.include_router(endpoints.auth.router, prefix="/auth", tags=["认证"])
