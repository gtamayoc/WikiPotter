@rem
@rem Gradle start up script for Windows (uses local Gradle distribution)
@rem

@if "%DEBUG%"=="" @echo off
@setlocal

set DIRNAME=%~dp0
if "%DIRNAME%"=="" set DIRNAME=.

set GRADLE_CMD=%DIRNAME%gradle-distribution\bin\gradle.bat

if not exist "%GRADLE_CMD%" (
    echo ERROR: Gradle distribution not found at %GRADLE_CMD% >&2
    exit /b 1
)

if defined JAVA_HOME (
    if exist "%JAVA_HOME%\bin\java.exe" (
        set JAVA_EXE=%JAVA_HOME%\bin\java.exe
    ) else (
        echo ERROR: JAVA_HOME is set to an invalid directory: %JAVA_HOME% >&2
        exit /b 1
    )
) else (
    set JAVA_EXE=java.exe
    where java.exe >nul 2>&1 || { echo ERROR: java not found in PATH and JAVA_HOME not set >&2 & exit /b 1 }
)

call "%GRADLE_CMD%" %*
