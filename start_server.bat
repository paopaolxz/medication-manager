@echo off
chcp 65001 >nul
echo ========================================
echo   智能用药管理系统 - 本地服务器启动器
echo ========================================
echo.
echo 正在启动本地服务器...
echo.
echo 请在浏览器中打开以下任一地址：
echo   http://localhost:8000/index.html
echo   http://127.0.0.1:8000/index.html
echo.
echo ========================================
echo.

REM 检查 Python 是否可用
python --version >nul 2>&1
if %errorlevel% == 0 (
    echo 使用 Python 3 启动服务器...
    python -m http.server 8000
    goto end
)

py --version >nul 2>&1
if %errorlevel% == 0 (
    echo 使用 Python 启动服务器...
    py -m http.server 8000
    goto end
)

REM 如果没有 Python，提示用户
echo.
echo ⚠️  未检测到 Python，请安装 Python 或使用其他方式启动服务器。
echo.
echo 可选方案：
echo 1. 安装 Python: https://www.python.org/downloads/
echo 2. 使用 VS Code 的 Live Server 扩展
echo 3. 使用 Node.js 的 http-server
echo.
pause

:end
