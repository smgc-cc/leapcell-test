#!/bin/sh

# ==============================
# 环境变量配置与默认值
# ==============================
# Agent 自动注册所需的变量
KOMARI_SERVER="${KOMARI_SERVER:-}"
KOMARI_SECRET="${KOMARI_SECRET:-}"

# ==============================
# 1. 启动 komari-agent
# ==============================
if [ -n "$KOMARI_SERVER" ] && [ -n "$KOMARI_SECRET" ]; then
    echo "[Komari] 启动监控..."
    # 修改点：添加 > /dev/stdout 2>&1
    /app/komari-agent -e "$KOMARI_SERVER" -t "$KOMARI_SECRET" --disable-auto-update > /dev/stdout 2>&1 &
else
    echo "[Komari] 未配置，跳过。"
fi

# ==============================
# 2. 启动主应用
# ==============================
echo "Starting app..."
exec node /app/server.js
