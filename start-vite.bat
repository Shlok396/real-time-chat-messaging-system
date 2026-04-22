@echo off
setlocal enabledelayedexpansion
set NODEJS_PATH=C:\Program Files\nodejs\node.exe
cd /d "C:\Users\SHLOK MISHRA\OneDrive\Desktop\real-time-chat-messaging-system"
"!NODEJS_PATH!" node_modules/vite/bin/vite.js --host 0.0.0.0
