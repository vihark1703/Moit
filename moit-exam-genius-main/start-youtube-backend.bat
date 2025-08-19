@echo off
echo Starting YouTube Practice Backend Server...
echo.

cd backend

echo Installing dependencies...
npm install

echo.
echo Starting server on http://localhost:5000
echo.
echo Make sure you have a valid Gemini API key configured!
echo Get one from: https://makersuite.google.com/app/apikey
echo.

node index.js

pause 