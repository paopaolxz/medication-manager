@echo off
chcp 65001 >nul
title 智能用药管理系统 - 完整服务启动

echo ================================================
echo    智能用药管理系统 - 完整服务启动器
echo ================================================
echo.

cd /d "%~dp0"

echo [1/5] 检查Python环境...
py -c "import flask" 2>nul
if %errorlevel% neq 0 (
    echo    正在安装 Flask 和相关依赖...
    pip install flask flask-cors --quiet
)

echo [2/5] 检查端口占用...
netstat -ano | findstr ":5000" >nul
if %errorlevel% equ 0 (
    echo    警告: 端口 5000 已被占用
    for /f "tokens=5" %%a in ('netstat -ano ^| findstr ":5000" ^| findstr "LISTENING"') do (
        echo    将终止进程 %%a
        taskkill /F /PID %%a >nul 2>&1
    )
)

echo [3/5] 初始化数据库...
if not exist "data" mkdir data
py -c "from data_storage import init_database; init_database()"

echo [4/5] 启动 API 服务器 (端口 5000)...
start "API服务器" cmd /c "py api_server.py"

echo [5/5] 等待服务启动...
timeout /t 3 /nobreak >nul

echo.
echo ================================================
echo    服务启动完成！
echo ================================================
echo.
echo    API地址:   http://localhost:5000/api/medications
echo    前端地址:  http://localhost:5000
echo.
echo    数据将存储在: data/medications.db
echo.
echo    按任意键打开浏览器...
echo ================================================
pause >nul
start http://localhost:5000
