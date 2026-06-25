@echo off
setlocal
cd /d "%~dp0"

where node >nul 2>nul
if errorlevel 1 (
  echo BLAD: Node.js nie jest dostepny.
  pause
  exit /b 1
)

node sync_timeline_data.js
if errorlevel 1 (
  echo.
  echo BLAD: Nie udalo sie odswiezyc danych strony.
  pause
  exit /b 1
)

node timeline_regression_test.js
if errorlevel 1 (
  echo.
  echo BLAD: Testy nie przeszly.
  pause
  exit /b 1
)

echo.
echo GOTOWE: strona korzysta z najnowszego JSON-a w folderze.
pause
