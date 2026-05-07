<p align="center">
  <a href="README.md">简体中文</a> |
  <a href="README.zh-TW.md">繁體中文</a> |
  <a href="README.en.md">English</a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/version-1.0.0-blue.svg" alt="Version">
  <img src="https://img.shields.io/badge/license-MIT-green.svg" alt="License">
  <img src="https://img.shields.io/badge/zero-dependencies-✓-success.svg" alt="Zero Dependencies">
  <img src="https://img.shields.io/badge/privacy-first-🔒-critical.svg" alt="Privacy First">
</p>

<h1 align="center">📦 PDFBox Web</h1>

<p align="center">
  <strong>免费开源、隐私优先的浏览器端 PDF 工具箱</strong><br>
  合并、分割、压缩、转换、加密、水印 — 所有处理完全在本地完成
</p>

---

## 🎉 项目介绍

**PDFBox Web** 是一款完全在浏览器中运行的 PDF 全能工具箱，提供 10+ 种专业 PDF 处理功能。您的文件永远不会离开您的设备——所有处理均在本地完成，无需上传到任何服务器。

### 💡 灵感来源

在日常工作中，PDF 处理是最常见的需求之一，但现有的在线 PDF 工具普遍存在隐私风险（需要上传文件）、功能限制（付费墙）、使用门槛（需要安装软件）等问题。PDFBox Web 致力于打造一个真正**免费、安全、零门槛**的 PDF 处理方案。

### 🌟 自研差异化亮点

- **🔒 隐私优先**：所有文件处理完全在浏览器本地完成，零网络传输
- **⚡ 零依赖运行**：无需安装任何软件，打开 `index.html` 即可使用
- **🌐 多语言支持**：内置简体中文、繁体中文、English 三语切换
- **🌙 暗黑模式**：支持亮色/暗色主题切换，偏好自动保存
- **📱 响应式设计**：完美适配桌面端和移动端浏览器
- **🧩 模块化架构**：插件式工具设计，轻松扩展新功能

---

## ✨ 核心特性

| 工具 | 功能描述 |
|------|----------|
| 📄 **PDF 合并** | 将多个 PDF 文件合并为一个文档，支持拖拽排序 |
| ✂️ **PDF 分割** | 按页码范围、每页拆分、按固定页数拆分 |
| 📦 **PDF 压缩** | 三级压缩策略，智能减小文件体积 |
| 🖼️ **PDF 转图片** | 导出为 PNG/JPG/WebP，支持自定义 DPI 和质量 |
| 📸 **图片转 PDF** | 多图片合成 PDF，支持 A4/Letter 等页面尺寸 |
| 🔐 **PDF 加密** | 为 PDF 添加密码保护 / 解密已有密码 |
| 💧 **PDF 水印** | 添加自定义文字水印，支持透明度、颜色、角度调节 |
| 🔄 **PDF 旋转** | 支持 90°/180°/270° 旋转，可指定页面范围 |
| 📑 **PDF 页面排序** | 拖拽重新排列 PDF 页面顺序 |
| 🌐 **HTML 转 PDF** | 将 HTML 内容转换为 PDF 文件 |

---

## 🚀 快速开始

### 在线使用

直接访问 [GitHub Pages](https://gitstq.github.io/PDFBox-Web/) 即可使用，无需任何安装。

### 本地部署

**方式一：直接打开（推荐）**

```bash
# 克隆仓库
git clone https://github.com/gitstq/PDFBox-Web.git
cd PDFBox-Web

# 直接在浏览器中打开 index.html
open index.html   # macOS
xdg-open index.html   # Linux
start index.html   # Windows
```

**方式二：本地服务器**

```bash
# 使用 Python
python3 -m http.server 8080

# 使用 Node.js
npx serve .

# 使用 PHP
php -S localhost:8080
```

然后访问 `http://localhost:8080`。

### 环境要求

- 现代浏览器（Chrome 80+、Firefox 78+、Safari 14+、Edge 80+）
- 无需 Node.js、Python 或任何其他运行时
- 无需网络连接（CDN 资源首次加载后可离线使用）

---

## 📖 详细使用指南

### 合并 PDF

1. 点击「PDF 合并」工具卡片
2. 拖拽或选择多个 PDF 文件
3. 点击「🚀 开始处理」
4. 下载合并后的 PDF 文件

### 分割 PDF

1. 选择「PDF 分割」工具
2. 上传 PDF 文件
3. 选择分割模式：
   - **每页拆分**：将每一页导出为独立 PDF
   - **按范围拆分**：输入页码范围（如 `1-3,5,7-9`）
   - **按大小拆分**：每 N 页拆分为一个文件
4. 点击处理，下载结果

### 压缩 PDF

1. 选择「PDF 压缩」工具
2. 上传 PDF 文件
3. 选择压缩级别：
   - **低**：最佳质量，约 10-20% 体积缩减
   - **中**：平衡模式，约 30-50% 体积缩减
   - **高**：最小体积，约 50-70% 体积缩减
4. 处理完成后可查看压缩前后的体积对比

### 更多功能

每个工具都提供了直观的选项面板，按照界面提示操作即可。所有工具都支持拖拽上传，处理完成后可直接下载结果文件。

---

## 💡 设计思路与迭代规划

### 技术选型

- **pdf-lib**：纯 JavaScript PDF 操作库，支持创建、修改、合并 PDF
- **PDF.js**：Mozilla 出品的 PDF 渲染引擎，用于 PDF 转图片
- **jsPDF**：客户端 PDF 生成库，用于 HTML 转 PDF
- **html2canvas**：HTML 截图库，配合 jsPDF 使用
- **Tailwind CSS**：实用优先的 CSS 框架，CDN 引入无需构建

### 架构设计

```
PDFBox-Web/
├── index.html          # 主页面（单页应用）
├── css/
│   └── style.css       # 自定义样式 + 暗黑模式
├── js/
│   ├── app.js          # 主应用控制器
│   ├── i18n.js         # 国际化模块
│   ├── tools.js        # 工具注册中心 + 通用工具函数
│   ├── pdf-merge.js    # PDF 合并模块
│   ├── pdf-split.js    # PDF 分割模块
│   ├── pdf-compress.js # PDF 压缩模块
│   ├── pdf-to-image.js # PDF 转图片模块
│   ├── image-to-pdf.js # 图片转 PDF 模块
│   ├── pdf-encrypt.js  # PDF 加密/解密模块
│   ├── pdf-watermark.js# PDF 水印模块
│   ├── pdf-rotate.js   # PDF 旋转模块
│   ├── pdf-reorder.js  # PDF 页面排序模块
│   └── html-to-pdf.js  # HTML 转 PDF 模块
├── LICENSE             # MIT 开源协议
└── .gitignore          # Git 忽略规则
```

### 后续迭代计划

- [ ] **OCR 文字识别**：集成 Tesseract.js，支持扫描件文字提取
- [ ] **PDF 编辑**：支持添加文字、图片、形状标注
- [ ] **批量处理**：支持文件夹级别的批量操作
- [ ] **PDF 签名**：手写签名 / 图片签名功能
- [ ] **Service Worker**：完整的离线支持
- [ ] **PWA 支持**：安装到桌面，像原生应用一样使用
- [ ] **更多语言**：日语、韩语、西班牙语等

---

## 📦 部署指南

### GitHub Pages 部署

1. Fork 本仓库
2. 进入 Settings → Pages
3. Source 选择 `main` 分支
4. 保存后等待部署完成

### Nginx 部署

```nginx
server {
    listen 80;
    server_name pdfbox.yourdomain.com;
    root /var/www/PDFBox-Web;
    index index.html;

    location / {
        try_files $uri $uri/ =404;
        add_header Cache-Control "no-cache";
    }
}
```

### Docker 部署

```dockerfile
FROM nginx:alpine
COPY . /usr/share/nginx/html
EXPOSE 80
```

```bash
docker build -t pdfbox-web .
docker run -d -p 8080:80 pdfbox-web
```

---

## 🤝 贡献指南

欢迎各种形式的贡献！请遵循以下步骤：

1. Fork 本仓库
2. 创建功能分支 (`git checkout -b feature/amazing-tool`)
3. 提交更改 (`git commit -m 'feat: add amazing tool'`)
4. 推送到分支 (`git push origin feature/amazing-tool`)
5. 创建 Pull Request

### 提交规范

遵循 [Conventional Commits](https://www.conventionalcommits.org/) 规范：

- `feat:` 新增功能
- `fix:` 修复问题
- `docs:` 文档更新
- `style:` 代码格式调整
- `refactor:` 代码重构
- `i18n:` 多语言更新

---

## 📄 开源协议

本项目基于 [MIT License](LICENSE) 开源，可自由使用、修改和分发。

---

<p align="center">
  Made with ❤️ by <a href="https://github.com/gitstq">gitstq</a>
</p>
