#!/bin/bash

# 老年人智能用药管理系统 - 项目初始化脚本

PROJECT_ROOT="d:/programming/traeSolotest/1/medication-manager"

echo "=========================================="
echo "  老年人智能用药管理系统 - 项目初始化"
echo "=========================================="

# 创建后端目录结构
echo "[1/4] 创建后端目录结构..."
mkdir -p "$PROJECT_ROOT/backend/app/api/v1"
mkdir -p "$PROJECT_ROOT/backend/app/core"
mkdir -p "$PROJECT_ROOT/backend/app/db"
mkdir -p "$PROJECT_ROOT/backend/app/services"
mkdir -p "$PROJECT_ROOT/backend/app/schemas"
mkdir -p "$PROJECT_ROOT/backend/app/utils"
mkdir -p "$PROJECT_ROOT/backend/app/modules/user"
mkdir -p "$PROJECT_ROOT/backend/app/modules/medication"
mkdir -p "$PROJECT_ROOT/backend/app/modules/reminder"
mkdir -p "$PROJECT_ROOT/backend/app/modules/prescription"
mkdir -p "$PROJECT_ROOT/backend/app/modules/shape"
mkdir -p "$PROJECT_ROOT/backend/app/modules/tracking"
mkdir -p "$PROJECT_ROOT/backend/app/modules/i18n"
mkdir -p "$PROJECT_ROOT/backend/tests"
mkdir -p "$PROJECT_ROOT/backend/data"
mkdir -p "$PROJECT_ROOT/backend/uploads"

# 创建前端目录结构
echo "[2/4] 创建前端目录结构..."
mkdir -p "$PROJECT_ROOT/frontend/src/components/common"
mkdir -p "$PROJECT_ROOT/frontend/src/components/layout"
mkdir -p "$PROJECT_ROOT/frontend/src/screens"
mkdir -p "$PROJECT_ROOT/frontend/src/services"
mkdir -p "$PROJECT_ROOT/frontend/src/hooks"
mkdir -p "$PROJECT_ROOT/frontend/src/store"
mkdir -p "$PROJECT_ROOT/frontend/src/locales/zh-CN"
mkdir -p "$PROJECT_ROOT/frontend/src/locales/en"
mkdir -p "$PROJECT_ROOT/frontend/src/locales/yue"
mkdir -p "$PROJECT_ROOT/frontend/src/assets/images"
mkdir -p "$PROJECT_ROOT/frontend/src/utils"

echo "[3/4] 项目结构创建完成!"

echo "[4/4] 生成目录结构文档..."
