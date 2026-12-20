#!/bin/zsh
cd -- "${0:A:h}" || exit 1
export PATH="/opt/homebrew/bin:/usr/local/bin:$PATH"
if ! python3 -c 'import sys; sys.exit(sys.version_info < (3, 8))' 2>/dev/null; then
  print '请先从 https://www.python.org/downloads/ 安装 Python 3.8 或更新版本，再打开花期。'
  read -r '?按回车键退出。'
  exit 1
fi
exec python3 -B garden.py serve --open
