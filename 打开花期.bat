@echo off
setlocal DisableDelayedExpansion
chcp 65001 >nul
pushd "%~dp0" || goto failed
py -3 -c "import sys; sys.exit(sys.version_info < (3, 8))" >nul 2>&1
if not errorlevel 1 goto launch_py
python -c "import sys; sys.exit(sys.version_info < (3, 8))" >nul 2>&1
if not errorlevel 1 goto launch_python
echo 请先从 https://www.python.org/downloads/ 安装 Python 3.8 或更新版本，再打开花期。
goto failed

:launch_py
py -3 -B garden.py serve --open
goto finish

:launch_python
python -B garden.py serve --open

:finish
if errorlevel 1 goto failed
popd
exit /b 0

:failed
echo 花期启动失败，请检查上方提示。
pause
exit /b 1
