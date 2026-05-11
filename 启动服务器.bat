@echo off
chcp 65001 >nul
title 智能用药管理系统 - 本地服务器
color 0A

echo ========================================
echo   智能用药管理系统 - 本地服务器
echo ========================================
echo.

REM 切换到脚本所在目录
cd /d "%~dp0"

echo 当前目录: %CD%
echo.

REM 检查端口是否被占用
netstat -ano | findstr ":8000" >nul
if %errorlevel% == 0 (
    echo ⚠️  端口 8000 已被占用！
    echo.
    echo 请先停止占用端口的程序，或者使用其他端口。
    echo.
    echo 要查找占用端口的进程？
    echo 1. 打开任务管理器
    echo 2. 查看进程ID (PID)
    echo 3. 结束该进程
    echo.
    pause
    exit /b
)

echo 正在启动本地服务器...
echo.
echo ✅ 请在浏览器中打开以下地址：
echo.
echo    http://localhost:8000/index.html
echo    或
echo    http://127.0.0.1:8000/index.html
echo.
echo 按 Ctrl+C 停止服务器
echo ========================================
echo.

REM 尝试多种方式启动 Python 服务器
where python >nul 2>&1
if %errorlevel% == 0 (
    echo [信息] 使用 python 启动...
    python -m http.server 8000
    goto end
)

where py >nul 2>&1
if %errorlevel% == 0 (
    echo [信息] 使用 py 启动...
    py -m http.server 8000
    goto end
)

REM 尝试 Python3
where python3 >nul 2>&1
if %errorlevel% == 0 (
    echo [信息] 使用 python3 启动...
    python3 -m http.server 8000
    goto end
)

echo.
echo ⚠️  未检测到 Python！
echo.
echo 请选择以下方案之一：
echo.
echo 方案1: 安装 Python
echo   - 下载地址: https://www.python.org/downloads/
echo   - 安装时勾选 "Add Python to PATH"
echo.
echo 方案2: 使用 VS Code Live Server
echo   - 在 VS Code 中安装 "Live Server" 扩展
echo   - 右键点击 index.html
echo   - 选择 "Open with Live Server"
echo.
echo 方案3: 使用 Node.js
echo   - npm install -g http-server
echo   - npx http-server -p 8000
echo.
pause

:end
