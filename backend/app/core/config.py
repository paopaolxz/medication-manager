"""
配置模块 - 管理应用程序配置
遵循分层原则：配置层只负责配置，不涉及业务逻辑
"""
from pydantic_settings import BaseSettings
from typing import Optional
from functools import lru_cache
import os

class Settings(BaseSettings):
    """应用程序配置"""
    
    # 数据库配置
    database_url: str = "sqlite+aiosqlite:///./data/medication_manager.db"
    
    # 文件存储配置
    upload_dir: str = "./uploads"
    backup_dir: str = "./data/backups"
    max_file_size: int = 10 * 1024 * 1024  # 10MB
    
    # 安全配置
    secret_key: str = "dev-secret-key-change-in-production"
    algorithm: str = "HS256"
    access_token_expire_minutes: int = 10080  # 7天
    
    # 应用配置
    app_name: str = "老年人智能用药管理系统"
    app_version: str = "1.0.0"
    debug: bool = True
    
    # 多语言配置
    default_locale: str = "zh-CN"
    supported_locales: list = ["zh-CN", "en", "yue"]
    
    class Config:
        env_file = ".env"
        case_sensitive = False

@lru_cache()
def get_settings() -> Settings:
    """获取配置单例"""
    return Settings()

settings = get_settings()
