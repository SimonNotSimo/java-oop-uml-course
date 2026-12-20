@echo off
set STEP=%1
if "%STEP%"=="" set STEP=4
set DIR=step%STEP%
if not exist "%DIR%" (
  echo Usage: run.bat [1^|2^|3^|4]
  exit /b 1
)
echo === Compilation de %DIR% ===
javac %DIR%\*.java
if errorlevel 1 exit /b 1
echo === Execution de %DIR%\Main ===
java -cp %DIR% Main
