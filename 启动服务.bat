@echo off
chcp 65001 >nul
title 智能用药管理系统 - 服务启动器

echo ================================================
echo    智能用药管理系统 - 服务启动器
echo ================================================
echo.

cd /d "%~dp0"

echo [1/3] 检查端口占用...
netstat -ano | findstr ":8000" >nul
if %errorlevel% equ 0 (
    echo     警告: 端口 8000 已被占用，将终止旧进程...
    for /f "tokens=5" %%a in ('netstat -ano ^| findstr ":8000" ^| findstr "LISTENING"') do (
        taskkill /F /PID %%a >nul 2>&1
    )
)

netstat -ano | findstr ":8001" >nul
if %errorlevel% equ 0 (
    echo     警告: 端口 8001 已被占用，将终止旧进程...
    for /f "tokens=5" %%a in ('netstat -ano ^| findstr ":8001" ^| findstr "LISTENING"') do (
        taskkill /F /PID %%a >nul 2>&1
    )
)

echo.
echo [2/3] 启动前端静态服务器 (端口 8000)...
start "前端服务器" cmd /c "py -m http.server 8000 --directory \"%~dp0\""

timeout /t 2 /nobreak >nul

echo [3/3] 检查服务状态...
timeout /t 1 /nobreak >nul

netstat -ano | findstr ":8000" | findstr "LISTENING" >nul
if %errorlevel% equ 0 (
    echo.
    echo ================================================
    echo    服务启动成功！
    echo ================================================
    echo.
    echo    前端地址: http://localhost:8000
    echo.
    echo    按任意键打开浏览器...
    echo ================================================
    pause >nul
    start http://localhost:8000
) else (
    echo.
    echo ================================================
    echo    启动失败！请检查 Python 是否安装
    echo ================================================
    pause
)
