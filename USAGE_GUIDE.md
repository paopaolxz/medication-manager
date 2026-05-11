# 智能用药管理系统 - 使用说明

## 📱 摄像头和语音功能使用说明

### 问题说明
当您使用 IP 地址（如 `http://192.168.1.100`）访问应用时，**摄像头和语音识别功能将无法正常使用**。

这是现代浏览器的安全限制，以下 API 仅在 **HTTPS** 或 **localhost** 环境下可用：
- `navigator.mediaDevices.getUserMedia`（摄像头访问）
- `SpeechRecognition`（语音识别）

---

## ✅ 推荐访问方式

### 方式一：使用 localhost（推荐）
```
http://localhost/medication-manager/index.html
或
http://127.0.0.1/medication-manager/index.html
```

### 方式二：使用 HTTPS
如果需要在局域网访问其他设备，需要配置 HTTPS 证书。

---

## 🚀 本地运行指南

### 1. 使用 Python 启动本地服务器
```bash
# Python 3
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000
```

然后在浏览器访问：
```
http://localhost:8000/index.html
```

### 2. 使用 Node.js 启动
```bash
# 安装 http-server
npm install -g http-server

# 启动服务器
http-server -p 8000 -c-1
```

### 3. 使用 VS Code Live Server
1. 安装 "Live Server" 扩展
2. 右键点击 `index.html`
3. 选择 "Open with Live Server"

---

## 🔍 功能受限情况

| 功能 | HTTP (IP) | HTTP (localhost) | HTTPS |
|------|-----------|------------------|-------|
| 药物管理 | ✅ | ✅ | ✅ |
| 提醒功能 | ✅ | ✅ | ✅ |
| 多语言切换 | ✅ | ✅ | ✅ |
| 摄像头拍照 | ❌ | ✅ | ✅ |
| 语音命令 | ❌ | ✅ | ✅ |
| 图库上传 | ✅ | ✅ | ✅ |

---

## ⚠️ 已添加的改进

### 1. 安全警告提示
- 使用 IP 访问时会自动显示警告横幅
- 提示正确的访问方式

### 2. 友好错误信息
- 摄像头启动失败时显示详细原因
- 语音识别失败时提供针对性提示
- 区分权限拒绝、设备未找到等不同错误

### 3. 优雅降级处理
- 功能不可用时不会崩溃
- 提供清晰的解决建议

---

## 🌐 HTTPS 配置（可选）

如需局域网 HTTPS 访问，可以使用以下工具：

### 使用 mkcert（本地证书）
```bash
# 安装 mkcert
# Windows: choco install mkcert
# macOS: brew install mkcert
# Linux: apt install mkcert

# 生成本地 CA
mkcert -install

# 为 localhost 生成证书
mkcert localhost 127.0.0.1 ::1

# 使用 Node.js https 服务器运行
```

### 使用 ngrok（临时公网访问）
```bash
ngrok http 8000
```
会提供一个临时 HTTPS URL。

---

## 📞 常见问题

**Q: 为什么在手机上用 IP 访问不能用摄像头？**
A: 手机浏览器同样有安全限制，请在电脑上使用 localhost 访问，或配置 HTTPS。

**Q: 如何在局域网内给家人使用？**
A: 建议使用 localhost 访问，或者配置 HTTPS 证书。

**Q: 图库上传功能可以用吗？**
A: 可以！图库上传功能不受此限制，可以正常使用。

---

## 📝 更新日志

### 2026-05-11
- ✅ 添加安全状态检测
- ✅ 添加安全警告提示
- ✅ 改进摄像头启动错误处理
- ✅ 改进语音识别错误处理
- ✅ 添加详细使用说明文档
