# 🚀 Vercel 部署指南

## 方式一：Vercel Dashboard 直接拖拽部署（最简单）

### 操作步骤：

1. **打开 Vercel Dashboard**
   - 访问 https://vercel.com/dashboard
   - 登录或注册 Vercel 账号（推荐使用 GitHub 账号登录）

2. **创建新项目**
   - 点击右上角 **"Add New..."** → **"Project"**
   - 选择 **"Import Third-Party Git Repository"** 或直接拖拽

3. **拖拽上传**
   - 如果选择拖拽，直接将 `medication-manager` 文件夹拖入页面
   - Vercel 会自动检测静态网站配置

4. **配置项目**
   - Project Name: `smart-medication-manager`
   - Framework Preset: `Other`
   - Build Command: 留空
   - Output Directory: `.` 或留空

5. **部署**
   - 点击 **"Deploy"**
   - 等待 10-30 秒，部署完成！

6. **获取访问地址**
   - 部署成功后，你会获得一个免费域名，如：
   - `https://smart-medication-manager.vercel.app`

---

## 方式二：通过 GitHub 部署（推荐长期维护）

### 准备工作：

1. **创建 GitHub 账号**（如果没有）
   - 访问 https://github.com
   - 注册账号并验证邮箱

2. **创建代码仓库**
   - 访问 https://github.com/new
   - Repository name: `smart-medication-manager`
   - 选择 **Private** 或 **Public**
   - 点击 **"Create repository"**

3. **上传代码到 GitHub**
   - 在 GitHub 仓库页面点击 **"uploading an existing file"**
   - 将 `medication-manager` 文件夹中的所有文件拖入上传区域
   - 点击 **"Commit changes"**

4. **连接 Vercel**
   - 访问 https://vercel.com/dashboard
   - 点击 **"Add New..."** → **"Project"**
   - 在 "Import Git Repository" 页面找到你的仓库
   - 点击 **"Import"**

5. **配置并部署**
   - Project Name: `smart-medication-manager`
   - Framework Preset: `Other`
   - 点击 **"Deploy"**

---

## 方式三：使用 Vercel CLI 命令行部署

### 安装必要工具：

```bash
# 1. 安装 Node.js（包含 npm）
# 下载地址：https://nodejs.org/
# 选择 LTS 版本下载并安装

# 2. 打开命令行（PowerShell 或 CMD）

# 3. 安装 Vercel CLI
npm install -g vercel

# 4. 登录 Vercel
vercel login

# 5. 进入项目目录
cd d:\programming\traeSolotest\1\medication-manager

# 6. 部署到预览环境
vercel

# 7. 部署到生产环境
vercel --prod
```

---

## 部署后访问

部署成功后，访问以下地址之一：
- Vercel 提供的免费域名：`https://your-project.vercel.app`
- 自定义域名（可选配置）

---

## 常见问题

### Q: 部署后样式丢失？
**A:** 确保 `index.html` 中没有绝对路径引用，检查所有 CSS/JS 路径。

### Q: 刷新页面后 404？
**A:** 这是 SPA（单页应用）的常见问题。
**解决方案：** 已在 `vercel.json` 中配置了路由重写。

### Q: 如何更新网站内容？
- **方式一**: 重新拖拽文件到 Vercel Dashboard
- **方式二**: 更新 GitHub 仓库，Vercel 会自动部署

---

## 项目已创建的文件

| 文件 | 说明 |
|------|------|
| `vercel.json` | Vercel 部署配置 |
| `package.json` | 项目元数据 |
| `DEPLOYMENT.md` | 详细部署文档 |

---

## 📱 功能说明

本项目为**纯前端静态网站**：
- ✅ 无需后端服务器
- ✅ 无需数据库（使用浏览器 localStorage）
- ✅ 全球 CDN 加速
- ✅ 自动 HTTPS 证书
- ✅ 响应式设计，支持移动端

---

**立即开始**：访问 https://vercel.com/dashboard 开始部署！
