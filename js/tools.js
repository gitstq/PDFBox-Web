/**
 * PDFBox Web - Tool Definitions & Registry
 * Central registry for all PDF tools with their metadata
 */

const TOOLS = [
    {
        id: 'merge',
        icon: '📄',
        color: 'from-blue-500 to-blue-600',
        bgLight: 'bg-blue-50',
        textColor: 'text-blue-600',
        borderColor: 'border-blue-200',
        acceptTypes: '.pdf',
        acceptMime: ['application/pdf'],
        multiple: true,
        minFiles: 2,
        category: 'organize'
    },
    {
        id: 'split',
        icon: '✂️',
        color: 'from-red-500 to-red-600',
        bgLight: 'bg-red-50',
        textColor: 'text-red-600',
        borderColor: 'border-red-200',
        acceptTypes: '.pdf',
        acceptMime: ['application/pdf'],
        multiple: false,
        minFiles: 1,
        category: 'organize'
    },
    {
        id: 'compress',
        icon: '📦',
        color: 'from-green-500 to-green-600',
        bgLight: 'bg-green-50',
        textColor: 'text-green-600',
        borderColor: 'border-green-200',
        acceptTypes: '.pdf',
        acceptMime: ['application/pdf'],
        multiple: false,
        minFiles: 1,
        category: 'optimize'
    },
    {
        id: 'toImage',
        icon: '🖼️',
        color: 'from-purple-500 to-purple-600',
        bgLight: 'bg-purple-50',
        textColor: 'text-purple-600',
        borderColor: 'border-purple-200',
        acceptTypes: '.pdf',
        acceptMime: ['application/pdf'],
        multiple: false,
        minFiles: 1,
        category: 'convert'
    },
    {
        id: 'toPdf',
        icon: '📸',
        color: 'from-pink-500 to-pink-600',
        bgLight: 'bg-pink-50',
        textColor: 'text-pink-600',
        borderColor: 'border-pink-200',
        acceptTypes: '.png,.jpg,.jpeg,.webp,.bmp,.gif',
        acceptMime: ['image/png', 'image/jpeg', 'image/webp', 'image/bmp', 'image/gif'],
        multiple: true,
        minFiles: 1,
        category: 'convert'
    },
    {
        id: 'encrypt',
        icon: '🔐',
        color: 'from-amber-500 to-amber-600',
        bgLight: 'bg-amber-50',
        textColor: 'text-amber-600',
        borderColor: 'border-amber-200',
        acceptTypes: '.pdf',
        acceptMime: ['application/pdf'],
        multiple: false,
        minFiles: 1,
        category: 'security'
    },
    {
        id: 'watermark',
        icon: '💧',
        color: 'from-cyan-500 to-cyan-600',
        bgLight: 'bg-cyan-50',
        textColor: 'text-cyan-600',
        borderColor: 'border-cyan-200',
        acceptTypes: '.pdf',
        acceptMime: ['application/pdf'],
        multiple: false,
        minFiles: 1,
        category: 'edit'
    },
    {
        id: 'rotate',
        icon: '🔄',
        color: 'from-indigo-500 to-indigo-600',
        bgLight: 'bg-indigo-50',
        textColor: 'text-indigo-600',
        borderColor: 'border-indigo-200',
        acceptTypes: '.pdf',
        acceptMime: ['application/pdf'],
        multiple: false,
        minFiles: 1,
        category: 'edit'
    },
    {
        id: 'reorder',
        icon: '📑',
        color: 'from-teal-500 to-teal-600',
        bgLight: 'bg-teal-50',
        textColor: 'text-teal-600',
        borderColor: 'border-teal-200',
        acceptTypes: '.pdf',
        acceptMime: ['application/pdf'],
        multiple: false,
        minFiles: 1,
        category: 'organize'
    },
    {
        id: 'htmlToPdf',
        icon: '🌐',
        color: 'from-orange-500 to-orange-600',
        bgLight: 'bg-orange-50',
        textColor: 'text-orange-600',
        borderColor: 'border-orange-200',
        acceptTypes: '',
        acceptMime: [],
        multiple: false,
        minFiles: 0,
        category: 'convert'
    }
];

/**
 * Get tool by ID
 * @param {string} id - Tool ID
 * @returns {Object|null} Tool definition
 */
function getTool(id) {
    return TOOLS.find(t => t.id === id) || null;
}

/**
 * Get tool title
 * @param {Object} tool - Tool definition
 * @returns {string} Localized title
 */
function getToolTitle(tool) {
    return t(`tool.${tool.id}.title`);
}

/**
 * Get tool description
 * @param {Object} tool - Tool definition
 * @returns {string} Localized description
 */
function getToolDesc(tool) {
    return t(`tool.${tool.id}.desc`);
}

/**
 * Render tool cards on the home page
 */
function renderToolCards() {
    const grid = document.getElementById('toolsGrid');
    if (!grid) return;

    grid.innerHTML = TOOLS.map(tool => `
        <div class="tool-card bg-white rounded-xl p-5 shadow-sm border border-gray-100 cursor-pointer hover:border-gray-300" 
             onclick="openTool('${tool.id}')" role="button" tabindex="0"
             onkeydown="if(event.key==='Enter')openTool('${tool.id}')">
            <div class="w-12 h-12 ${tool.bgLight} rounded-xl flex items-center justify-center text-2xl mb-3">${tool.icon}</div>
            <h3 class="font-semibold text-gray-900 mb-1">${getToolTitle(tool)}</h3>
            <p class="text-xs text-gray-500 leading-relaxed">${getToolDesc(tool)}</p>
        </div>
    `).join('');
}

/**
 * Format file size
 * @param {number} bytes - File size in bytes
 * @returns {string} Formatted size string
 */
function formatFileSize(bytes) {
    if (bytes === 0) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
}

/**
 * Read file as ArrayBuffer
 * @param {File} file - File object
 * @returns {Promise<ArrayBuffer>} File data
 */
function readFileAsArrayBuffer(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.onerror = () => reject(new Error(`Failed to read file: ${file.name}`));
        reader.readAsArrayBuffer(file);
    });
}

/**
 * Read file as data URL
 * @param {File} file - File object
 * @returns {Promise<string>} Data URL
 */
function readFileAsDataURL(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.onerror = () => reject(new Error(`Failed to read file: ${file.name}`));
        reader.readAsDataURL(file);
    });
}

/**
 * Get PDF page count
 * @param {ArrayBuffer} data - PDF file data
 * @returns {Promise<number>} Page count
 */
async function getPDFPageCount(data) {
    const pdf = await PDFLib.PDFDocument.load(data, { ignoreEncryption: true });
    return pdf.getPageCount();
}

/**
 * Download blob as file
 * @param {Blob} blob - File blob
 * @param {string} filename - File name
 */
function downloadBlob(blob, filename) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}

/**
 * Download multiple blobs as files
 * @param {Array<{blob: Blob, name: string}>} files - Array of blob/name pairs
 */
function downloadMultipleBlobs(files) {
    files.forEach((f, i) => {
        setTimeout(() => downloadBlob(f.blob, f.name), i * 300);
    });
}

/**
 * Show toast notification
 * @param {string} message - Toast message
 * @param {string} type - Toast type: 'success', 'error', 'info'
 * @param {number} duration - Duration in ms
 */
function showToast(message, type = 'info', duration = 3000) {
    const container = document.getElementById('toastContainer');
    const colors = {
        success: 'bg-green-500',
        error: 'bg-red-500',
        info: 'bg-blue-500'
    };
    const toast = document.createElement('div');
    toast.className = `toast ${colors[type]} text-white px-5 py-3 rounded-xl shadow-lg text-sm font-medium max-w-xs`;
    toast.textContent = message;
    container.appendChild(toast);

    setTimeout(() => {
        toast.classList.add('toast-exit');
        setTimeout(() => toast.remove(), 300);
    }, duration);
}

/**
 * Parse page range string
 * @param {string} rangeStr - Range string like "1-3,5,7-9"
 * @param {number} maxPage - Maximum page number
 * @returns {number[]} Array of page numbers (1-indexed)
 */
function parsePageRange(rangeStr, maxPage) {
    const pages = new Set();
    const parts = rangeStr.split(',').map(s => s.trim()).filter(Boolean);
    
    for (const part of parts) {
        if (part.includes('-')) {
            const [startStr, endStr] = part.split('-').map(s => s.trim());
            const start = parseInt(startStr, 10);
            const end = parseInt(endStr, 10);
            if (isNaN(start) || isNaN(end) || start < 1 || end > maxPage || start > end) {
                throw new Error(`Invalid range: ${part}`);
            }
            for (let i = start; i <= end; i++) {
                pages.add(i);
            }
        } else {
            const num = parseInt(part, 10);
            if (isNaN(num) || num < 1 || num > maxPage) {
                throw new Error(`Invalid page number: ${part}`);
            }
            pages.add(num);
        }
    }
    
    return Array.from(pages).sort((a, b) => a - b);
}
