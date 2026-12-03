@echo off
setlocal
cd /d "C:\Users\user\Desktop\0\target-learning"
start "Target Learning Server" /min "C:\Program Files\nodejs\node.exe" "C:\Users\user\Desktop\0\target-learning\node_modules\vite\bin\vite.js" --host 127.0.0.1 --port 5173
start "" "http://127.0.0.1:5173/"
