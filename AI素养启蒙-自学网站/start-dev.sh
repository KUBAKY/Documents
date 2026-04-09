#!/bin/bash
# AI素养启蒙网站 - 开发启动脚本

echo "🚀 启动AI素养启蒙网站开发服务器"
echo "=================================="
echo ""

cd "$(dirname "$0")/my-app"

echo "📦 检查依赖..."
if [ ! -d "node_modules" ]; then
    echo "正在安装依赖..."
    npm install
fi

echo ""
echo "🌐 启动开发服务器..."
echo "访问地址: http://localhost:3000"
echo ""
npm run dev
