@echo off
chcp 65001 >nul
rem ============================================================
rem 提示：本文件为 UTF-8 + CRLF 编码，请勿改成 LF 或 GBK，否则 cmd 会解析错乱
rem ============================================================
setlocal
title PROMPT LAB - 提示词效果库 - 本地预览
cd /d "%~dp0"

if "%~1"=="" (set "PORT=5173") else (set "PORT=%~1")

echo ============================================================
echo   PROMPT LAB - 提示词效果库
echo ------------------------------------------------------------
echo   目录 : %CD%
echo   端口 : %PORT%
echo   本机 : http://localhost:%PORT%/
for /f "tokens=2 delims=:" %%a in ('ipconfig ^| findstr /c:"IPv4"') do @for /f "tokens=1" %%b in ("%%a") do @echo   内网 : http://%%b:%PORT%/
echo   提示 : 内网伙伴用上面“内网”地址访问；若被防火墙拦截，
echo          请以管理员身份执行: netsh advfirewall firewall add rule name="PROMPT LAB %PORT%" dir=in action=allow protocol=TCP localport=%PORT%
echo ============================================================
echo.

where python >nul 2>nul && goto :use_python
where py >nul 2>nul && goto :use_py
where npx >nul 2>nul && goto :use_npx

echo [错误] 未检测到 Python 或 Node.js，请先安装其中一个。
echo.
pause
exit /b 1

:use_python
set "SRV=python -m http.server %PORT% --bind 0.0.0.0"
goto :serve

:use_py
set "SRV=py -m http.server %PORT% --bind 0.0.0.0"
goto :serve

:use_npx
set "SRV=npx --yes serve . -l %PORT%"
goto :serve

:serve
echo 浏览器会在 2 秒后自动打开，按 Ctrl+C 停止服务。
echo.
start "" /min powershell -NoProfile -Command "Start-Sleep 2; Start-Process 'http://localhost:%PORT%/'"
%SRV%

echo.
echo 服务已停止。
pause
