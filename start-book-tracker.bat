@echo off
echo Starting MongoDB server...
start cmd /k "mongod --dbpath C:\data\db"

timeout /t 5 > nul

echo Starting Backend server...
start cmd /k "cd /d C:\Users\spart\Downloads\book-tracker-app\backend && node server.js"

echo All services started. You can now open index.html from the frontend folder.
pause
