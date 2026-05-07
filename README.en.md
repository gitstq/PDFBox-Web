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
  <strong>Free, Open-Source, Privacy-First Browser-Based PDF Toolbox</strong><br>
  Merge, split, compress, convert, encrypt, watermark — all processing happens locally in your browser
</p>

---

## 🎉 About

**PDFBox Web** is a comprehensive PDF toolkit that runs entirely in your browser, offering 10+ professional PDF processing tools. Your files never leave your device — all processing is done locally with zero server uploads.

### 💡 Inspiration

PDF processing is one of the most common daily needs, yet existing online PDF tools suffer from privacy risks (requiring file uploads), feature limitations (paywalls), and high barriers to entry (requiring software installation). PDFBox Web aims to deliver a truly **free, secure, and zero-friction** PDF processing solution.

### 🌟 Key Differentiators

- **🔒 Privacy First**: All file processing happens entirely in your browser — zero network transfers
- **⚡ Zero Dependencies**: No software installation needed — just open `index.html` and start using
- **🌐 Multi-Language**: Built-in Simplified Chinese, Traditional Chinese, and English language switching
- **🌙 Dark Mode**: Light/dark theme toggle with persistent preference saving
- **📱 Responsive Design**: Perfectly optimized for both desktop and mobile browsers
- **🧩 Modular Architecture**: Plugin-based tool design for easy feature extension

---

## ✨ Features

| Tool | Description |
|------|-------------|
| 📄 **PDF Merge** | Combine multiple PDF files into one document with drag-and-drop reordering |
| ✂️ **PDF Split** | Split by page range, individual pages, or fixed page count |
| 📦 **PDF Compress** | Three compression levels with intelligent file size reduction |
| 🖼️ **PDF to Image** | Export as PNG/JPG/WebP with custom DPI and quality settings |
| 📸 **Image to PDF** | Combine multiple images into a PDF with A4/Letter page size support |
| 🔐 **PDF Encrypt** | Add password protection to PDFs / decrypt password-protected PDFs |
| 💧 **PDF Watermark** | Add custom text watermarks with opacity, color, and angle controls |
| 🔄 **PDF Rotate** | Rotate pages by 90°/180°/270° with specific page range support |
| 📑 **PDF Reorder** | Drag-and-drop page reordering |
| 🌐 **HTML to PDF** | Convert HTML content to PDF files |

---

## 🚀 Quick Start

### Use Online

Visit [GitHub Pages](https://gitstq.github.io/PDFBox-Web/) to use it instantly — no installation required.

### Local Deployment

**Option 1: Direct Open (Recommended)**

```bash
# Clone the repository
git clone https://github.com/gitstq/PDFBox-Web.git
cd PDFBox-Web

# Open index.html directly in your browser
open index.html   # macOS
xdg-open index.html   # Linux
start index.html   # Windows
```

**Option 2: Local Server**

```bash
# Using Python
python3 -m http.server 8080

# Using Node.js
npx serve .

# Using PHP
php -S localhost:8080
```

Then visit `http://localhost:8080`.

### Requirements

- Modern browser (Chrome 80+, Firefox 78+, Safari 14+, Edge 80+)
- No Node.js, Python, or any other runtime required
- No internet connection needed after first load (CDN resources cached)

---

## 📖 Usage Guide

### Merging PDFs

1. Click the "PDF Merge" tool card
2. Drag and drop or select multiple PDF files
3. Click "🚀 Start Processing"
4. Download the merged PDF

### Splitting PDFs

1. Select the "PDF Split" tool
2. Upload a PDF file
3. Choose split mode:
   - **Each page**: Export every page as a separate PDF
   - **By range**: Enter page range (e.g., `1-3,5,7-9`)
   - **By size**: Split every N pages into a file
4. Click process and download results

### Compressing PDFs

1. Select the "PDF Compress" tool
2. Upload a PDF file
3. Choose compression level:
   - **Low**: Best quality, ~10-20% size reduction
   - **Medium**: Balanced, ~30-50% size reduction
   - **High**: Smallest size, ~50-70% size reduction
4. View before/after size comparison after processing

### More Features

Each tool provides an intuitive options panel — just follow the interface prompts. All tools support drag-and-drop upload, and results can be downloaded directly after processing.

---

## 💡 Design Philosophy & Roadmap

### Tech Stack

- **pdf-lib**: Pure JavaScript PDF manipulation library for creating, modifying, and merging PDFs
- **PDF.js**: Mozilla's PDF rendering engine for PDF-to-image conversion
- **jsPDF**: Client-side PDF generation library for HTML-to-PDF conversion
- **html2canvas**: HTML screenshot library, used with jsPDF
- **Tailwind CSS**: Utility-first CSS framework, loaded via CDN — no build step needed

### Architecture

```
PDFBox-Web/
├── index.html          # Main page (Single Page Application)
├── css/
│   └── style.css       # Custom styles + dark mode
├── js/
│   ├── app.js          # Main application controller
│   ├── i18n.js         # Internationalization module
│   ├── tools.js        # Tool registry + utility functions
│   ├── pdf-merge.js    # PDF merge module
│   ├── pdf-split.js    # PDF split module
│   ├── pdf-compress.js # PDF compress module
│   ├── pdf-to-image.js # PDF to image module
│   ├── image-to-pdf.js # Image to PDF module
│   ├── pdf-encrypt.js  # PDF encrypt/decrypt module
│   ├── pdf-watermark.js# PDF watermark module
│   ├── pdf-rotate.js   # PDF rotate module
│   ├── pdf-reorder.js  # PDF page reorder module
│   └── html-to-pdf.js  # HTML to PDF module
├── LICENSE             # MIT License
└── .gitignore          # Git ignore rules
```

### Roadmap

- [ ] **OCR Text Recognition**: Integrate Tesseract.js for scanned document text extraction
- [ ] **PDF Editing**: Add text, image, and shape annotations
- [ ] **Batch Processing**: Folder-level batch operations
- [ ] **PDF Signing**: Handwritten signature / image signature support
- [ ] **Service Worker**: Full offline support
- [ ] **PWA Support**: Install to desktop like a native app
- [ ] **More Languages**: Japanese, Korean, Spanish, etc.

---

## 📦 Deployment

### GitHub Pages

1. Fork this repository
2. Go to Settings → Pages
3. Select `main` branch as Source
4. Save and wait for deployment

### Nginx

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

### Docker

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

## 🤝 Contributing

Contributions of all kinds are welcome! Please follow these steps:

1. Fork this repository
2. Create a feature branch (`git checkout -b feature/amazing-tool`)
3. Commit your changes (`git commit -m 'feat: add amazing tool'`)
4. Push to the branch (`git push origin feature/amazing-tool`)
5. Create a Pull Request

### Commit Convention

Follow [Conventional Commits](https://www.conventionalcommits.org/):

- `feat:` New feature
- `fix:` Bug fix
- `docs:` Documentation update
- `style:` Code formatting
- `refactor:` Code refactoring
- `i18n:` Multi-language update

---

## 📄 License

This project is licensed under the [MIT License](LICENSE). Free to use, modify, and distribute.

---

<p align="center">
  Made with ❤️ by <a href="https://github.com/gitstq">gitstq</a>
</p>
