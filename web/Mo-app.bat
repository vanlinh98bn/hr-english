@echo off
cd /d "%~dp0"
title Career English AI - dung dong cua so nay khi dang hoc
if not exist node_modules call npm install
curl -s -o nul http://127.0.0.1:5180/ && (start "" http://127.0.0.1:5180/ & exit /b)
call npm run dev -- --open
pause
