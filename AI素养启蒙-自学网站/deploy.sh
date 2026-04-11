#!/bin/bash

# AI素养启蒙网站 - 一键部署脚本
# 支持：Vercel、阿里云OSS、GitHub Pages

set -e

echo "🚀 AI素养启蒙网站部署脚本"
echo "============================"

# 颜色定义
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# 检查是否安装了必要工具
check_dependency() {
    if ! command -v $1 &> /dev/null; then
        echo -e "${RED}❌ 错误: 未安装 $1${NC}"
        echo "请先安装 $1 后再运行此脚本"
        exit 1
    fi
}

# 构建项目
build_project() {
    echo -e "${BLUE}📦 步骤1: 构建项目...${NC}"
    cd my-app

    echo "安装依赖..."
    npm install

    echo "构建生产版本..."
    npm run build

    if [ ! -d "dist" ]; then
        echo -e "${RED}❌ 构建失败，dist目录不存在${NC}"
        exit 1
    fi

    echo -e "${GREEN}✅ 构建成功！${NC}"
    cd ..
}

# 部署到 Vercel
deploy_vercel() {
    echo -e "${BLUE}🚀 部署到 Vercel...${NC}"

    check_dependency vercel

    cd my-app

    # 检查是否已登录
    if ! vercel whoami &> /dev/null; then
        echo "请先登录 Vercel:"
        vercel login
    fi

    # 生产部署
    vercel --prod

    echo -e "${GREEN}✅ 部署到 Vercel 成功！${NC}"
    cd ..
}

# 部署到阿里云 OSS
deploy_aliyun() {
    echo -e "${BLUE}☁️ 部署到阿里云 OSS...${NC}"

    check_dependency ossutil

    # 配置检查
    if [ -z "$OSS_BUCKET" ]; then
        echo -e "${YELLOW}⚠️ 请输入 OSS Bucket 名称:${NC}"
        read OSS_BUCKET
    fi

    echo "上传文件到 OSS..."
    ossutil cp -r ./my-app/dist/ oss://$OSS_BUCKET/ --update --force

    echo -e "${GREEN}✅ 上传到 OSS 成功！${NC}"
    echo -e "${YELLOW}📝 提示: 请确保已配置 CDN 刷新${NC}"
}

# 本地预览
preview_local() {
    echo -e "${BLUE}👀 启动本地预览...${NC}"
    cd my-app
    npm run dev
}

# 主菜单
show_menu() {
    echo ""
    echo "请选择部署方式:"
    echo "1) 🚀 Vercel (推荐 - 自动部署，全球CDN)"
    echo "2) ☁️ 阿里云 OSS (国内访问最快)"
    echo "3) 📦 GitHub Pages (免费简单)"
    echo "4) 👀 本地预览"
    echo "5) 🚪 退出"
    echo ""
}

# 主流程
main() {
    # 检查 Node.js
    check_dependency node
    check_dependency npm

    # 显示菜单
    show_menu

    echo -n "请输入选项 [1-5]: "
    read choice

    case $choice in
        1)
            build_project
            deploy_vercel
            ;;
        2)
            build_project
            deploy_aliyun
            ;;
        3)
            echo -e "${YELLOW}📦 GitHub Pages 自动部署已配置在 .github/workflows/deploy.yml${NC}"
            echo -e "${YELLOW}请推送到 GitHub 即可自动部署${NC}"
            ;;
        4)
            preview_local
            ;;
        5)
            echo "👋 再见！"
            exit 0
            ;;
        *)
            echo -e "${RED}❌ 无效选项${NC}"
            exit 1
            ;;
    esac

    echo ""
    echo -e "${GREEN}🎉 部署完成！祝阿拉蕾学习愉快！${NC}"
}

# 运行主流程
main
