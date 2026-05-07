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
  <strong>免費開源、隱私優先的瀏覽器端 PDF 工具箱</strong><br>
  合併、分割、壓縮、轉換、加密、浮水印 — 所有處理完全在本地完成
</p>

---

## 🎉 專案介紹

**PDFBox Web** 是一款完全在瀏覽器中運行的 PDF 全能工具箱，提供 10+ 種專業 PDF 處理功能。您的檔案永遠不會離開您的裝置——所有處理均在本地完成，無需上傳到任何伺服器。

### 💡 靈感來源

在日常工作中，PDF 處理是最常見的需求之一，但現有的線上 PDF 工具普遍存在隱私風險（需要上傳檔案）、功能限制（付費牆）、使用門檻（需要安裝軟體）等問題。PDFBox Web 致力於打造一個真正**免費、安全、零門檻**的 PDF 處理方案。

### 🌟 自研差異化亮點

- **🔒 隱私優先**：所有檔案處理完全在瀏覽器本地完成，零網路傳輸
- **⚡ 零依賴運行**：無需安裝任何軟體，打開 `index.html` 即可使用
- **🌐 多語言支援**：內建簡體中文、繁體中文、English 三語切換
- **🌙 暗黑模式**：支援亮色/暗色主題切換，偏好自動儲存
- **📱 響應式設計**：完美適配桌面端和行動端瀏覽器
- **🧩 模組化架構**：外掛式工具設計，輕鬆擴展新功能

---

## ✨ 核心特性

| 工具 | 功能描述 |
|------|----------|
| 📄 **PDF 合併** | 將多個 PDF 檔案合併為一個文件，支援拖曳排序 |
| ✂️ **PDF 分割** | 按頁碼範圍、每頁拆分、按固定頁數拆分 |
| 📦 **PDF 壓縮** | 三級壓縮策略，智慧減小檔案體積 |
| 🖼️ **PDF 轉圖片** | 匯出為 PNG/JPG/WebP，支援自訂 DPI 和品質 |
| 📸 **圖片轉 PDF** | 多圖片合成 PDF，支援 A4/Letter 等頁面尺寸 |
| 🔐 **PDF 加密** | 為 PDF 新增密碼保護 / 解密已有密碼 |
| 💧 **PDF 浮水印** | 新增自訂文字浮水印，支援透明度、顏色、角度調節 |
| 🔄 **PDF 旋轉** | 支援 90°/180°/270° 旋轉，可指定頁面範圍 |
| 📑 **PDF 頁面排序** | 拖曳重新排列 PDF 頁面順序 |
| 🌐 **HTML 轉 PDF** | 將 HTML 內容轉換為 PDF 檔案 |

---

## 🚀 快速開始

### 線上使用

直接訪問 [GitHub Pages](https://gitstq.github.io/PDFBox-Web/) 即可使用，無需任何安裝。

### 本地部署

**方式一：直接打開（推薦）**

```bash
# 克隆倉庫
git clone https://github.com/gitstq/PDFBox-Web.git
cd PDFBox-Web

# 直接在瀏覽器中打開 index.html
open index.html   # macOS
xdg-open index.html   # Linux
start index.html   # Windows
```

**方式二：本地伺服器**

```bash
# 使用 Python
python3 -m http.server 8080

# 使用 Node.js
npx serve .

# 使用 PHP
php -S localhost:8080
```

然後訪問 `http://localhost:8080`。

### 環境要求

- 現代瀏覽器（Chrome 80+、Firefox 78+、Safari 14+、Edge 80+）
- 無需 Node.js、Python 或任何其他運行時
- 無需網路連線（CDN 資源首次載入後可離線使用）

---

## 📖 詳細使用指南

### 合併 PDF

1. 點擊「PDF 合併」工具卡片
2. 拖曳或選擇多個 PDF 檔案
3. 點擊「🚀 開始處理」
4. 下載合併後的 PDF 檔案

### 分割 PDF

1. 選擇「PDF 分割」工具
2. 上傳 PDF 檔案
3. 選擇分割模式：
   - **每頁拆分**：將每一頁匯出為獨立 PDF
   - **按範圍拆分**：輸入頁碼範圍（如 `1-3,5,7-9`）
   - **按大小拆分**：每 N 頁拆分為一個檔案
4. 點擊處理，下載結果

### 壓縮 PDF

1. 選擇「PDF 壓縮」工具
2. 上傳 PDF 檔案
3. 選擇壓縮級別：
   - **低**：最佳品質，約 10-20% 體積縮減
   - **中**：平衡模式，約 30-50% 體積縮減
   - **高**：最小體積，約 50-70% 體積縮減
4. 處理完成後可查看壓縮前後的體積對比

### 更多功能

每個工具都提供了直觀的選項面板，按照介面提示操作即可。所有工具都支援拖曳上傳，處理完成後可直接下載結果檔案。

---

## 💡 設計思路與迭代規劃

### 技術選型

- **pdf-lib**：純 JavaScript PDF 操作庫，支援建立、修改、合併 PDF
- **PDF.js**：Mozilla 出品的 PDF 渲染引擎，用於 PDF 轉圖片
- **jsPDF**：客戶端 PDF 生成庫，用於 HTML 轉 PDF
- **html2canvas**：HTML 截圖庫，配合 jsPDF 使用
- **Tailwind CSS**：實用優先的 CSS 框架，CDN 引入無需建構

### 架構設計

```
PDFBox-Web/
├── index.html          # 主頁面（單頁應用）
├── css/
│   └── style.css       # 自訂樣式 + 暗黑模式
├── js/
│   ├── app.js          # 主應用控制器
│   ├── i18n.js         # 國際化模組
│   ├── tools.js        # 工具註冊中心 + 通用工具函式
│   ├── pdf-merge.js    # PDF 合併模組
│   ├── pdf-split.js    # PDF 分割模組
│   ├── pdf-compress.js # PDF 壓縮模組
│   ├── pdf-to-image.js # PDF 轉圖片模組
│   ├── image-to-pdf.js # 圖片轉 PDF 模組
│   ├── pdf-encrypt.js  # PDF 加密/解密模組
│   ├── pdf-watermark.js# PDF 浮水印模組
│   ├── pdf-rotate.js   # PDF 旋轉模組
│   ├── pdf-reorder.js  # PDF 頁面排序模組
│   └── html-to-pdf.js  # HTML 轉 PDF 模組
├── LICENSE             # MIT 開源協議
└── .gitignore          # Git 忽略規則
```

### 後續迭代計畫

- [ ] **OCR 文字辨識**：整合 Tesseract.js，支援掃描件文字擷取
- [ ] **PDF 編輯**：支援新增文字、圖片、形狀標註
- [ ] **批次處理**：支援資料夾級別的批次操作
- [ ] **PDF 簽名**：手寫簽名 / 圖片簽名功能
- [ ] **Service Worker**：完整的離線支援
- [ ] **PWA 支援**：安裝到桌面，像原生應用一樣使用
- [ ] **更多語言**：日語、韓語、西班牙語等

---

## 📦 部署指南

### GitHub Pages 部署

1. Fork 本倉庫
2. 進入 Settings → Pages
3. Source 選擇 `main` 分支
4. 儲存後等待部署完成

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

## 🤝 貢獻指南

歡迎各種形式的貢獻！請遵循以下步驟：

1. Fork 本倉庫
2. 建立功能分支 (`git checkout -b feature/amazing-tool`)
3. 提交變更 (`git commit -m 'feat: add amazing tool'`)
4. 推送到分支 (`git push origin feature/amazing-tool`)
5. 建立 Pull Request

### 提交規範

遵循 [Conventional Commits](https://www.conventionalcommits.org/) 規範：

- `feat:` 新增功能
- `fix:` 修復問題
- `docs:` 文件更新
- `style:` 程式碼格式調整
- `refactor:` 程式碼重構
- `i18n:` 多語言更新

---

## 📄 開源協議

本專案基於 [MIT License](LICENSE) 開源，可自由使用、修改和分發。

---

<p align="center">
  Made with ❤️ by <a href="https://github.com/gitstq">gitstq</a>
</p>
