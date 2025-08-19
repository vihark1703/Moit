@echo off
echo Starting MOIT Exam Genius - YouTube Practice Feature
echo.

echo Starting Backend Server...
start "Backend Server" cmd /k "cd backend && node index.js"

timeout /t 3

echo Starting Frontend Development Server...
start "Frontend Server" cmd /k "npm run dev"

echo.
echo Both servers are starting...
echo Backend: http://localhost:5000
echo Frontend: http://localhost:8081
echo.
echo Press any key to exit this window...
pause > nul
