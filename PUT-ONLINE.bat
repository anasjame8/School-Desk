@echo off
chcp 65001 >nul
cd /d "%~dp0"
title School Desk - put it online
echo.
echo  School/Kindergarten Management - putting the new version online (app + database rules)
echo  ==================================================================================
echo.
where node >nul 2>nul
if errorlevel 1 (
  echo  Node.js is not installed on this PC. The download page will open now.
  echo  Install the "LTS" version, restart the PC, then double-click this file again.
  start "" https://nodejs.org
  pause
  exit /b
)
echo  Step 1 of 2: sign in to Firebase. A browser window opens - choose the Google
echo  account that owns "pride-of-samarra" and press Allow. (Only the first time.)
echo.
call npx --yes firebase-tools@13 login
echo.
echo  Step 2 of 2: uploading...
call npx --yes firebase-tools@13 deploy --only firestore:rules,hosting --project pride-of-samarra
echo.
echo  If you see "Deploy complete!" above: open the Hosting URL on your MAIN ADMIN PC first,
echo  sign in as admin, then add your phone in Setup ^> Owner devices.
echo  If you see an error, take a photo of this window and send it to Claude.
echo.
pause
