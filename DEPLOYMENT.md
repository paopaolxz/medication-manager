# 🚀 Vercel 一键部署指南

## 智能用药管理系统

> 老年人智能用药管理系统 - 无障碍高对比度版本

---

## 📋 部署准备

### 1. 项目结构
```
medication-manager/
├── index.html          # 主应用入口
├── locales/            # 多语言翻译文件
│   ├── zh-CN.json
│   ├── en.json
│   ├── fr.json
│   ├── es.json
│   ├── pt.json
│   └── ha.json
├── vercel.json         # Vercel配置文件
└── package.json        # 项目配置文件
```

### 2. 配置文件说明

**vercel.json** - Vercel部署配置
```json
{
  "name": "smart-medication-manager",
  "version": 2,
  "builds": [{
    "src": "index.html",
    "use": "@vercel/static"
  }],
  "routes": [{
    "src": "/(.*)",
    "dest": "/index.html"
  }]
}
```

**package.json** - 项目元数据
```json
{
  "name": "smart-medication-manager",
  "scripts": {
    "dev": "python -m http.server 8000",
    "build": "echo 'Build completed'",
    "start": "python -m http.server 8000"
  }
}
```

---

## 🚀 一键部署到 Vercel

### 方法一：使用 Vercel CLI

```bash
# 1. 安装 Vercel CLI
npm install -g vercel

# 2. 登录账号
vercel login

# 3. 初始化项目
vercel init

# 4. 部署到生产环境
vercel --prod
```

### 方法二：使用 GitHub/GitLab 自动部署

1. **推送代码到 GitHub**
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin <your-github-repo-url>
git push -u origin main
```

2. **连接 Vercel**
- 访问 [Vercel Dashboard](https://vercel.com/dashboard)
- 点击 **Import Project**
- 选择你的 GitHub 仓库
- Vercel 将自动检测配置并部署

---

## ⚙️ 环境变量配置

如需后端API支持，可以添加以下环境变量：

| 变量名 | 说明 | 默认值 |
|--------|------|--------|
| `API_URL` | 后端API地址 | `http://localhost:5000` |
| `NODE_ENV` | 运行环境 | `production` |

---

## 📱 功能特性

- ✅ 处方解析模块（图像/语音/手动输入）
- ✅ 用药计划生成模块
- ✅ 智能提醒模块（弹窗+语音+亲属通知）
- ✅ 药品知识库模块（禁忌查询、药物互查）
- ✅ 多语言支持（中文、英文、法语、西班牙语、葡萄牙语、豪萨语）
- ✅ 高对比度无障碍设计

---

## 🔧 本地开发

```bash
# 启动开发服务器
python -m http.server 8000

# 或使用已创建的启动脚本
./启动服务.bat
```

访问地址：`http://localhost:8000`

---

## 📄 License

MIT License
