/**
 * PDFBox Web - Main Application Controller
 * Orchestrates tool selection, file handling, processing, and UI
 */

(function () {
    'use strict';

    // State
    let currentTool = null;
    let selectedFiles = [];
    let isProcessing = false;

    // Tool processor map
    const PROCESSORS = {
        merge: window.PDFMerge,
        split: window.PDFSplit,
        compress: window.PDFCompress,
        toImage: window.PDFToImage,
        toPdf: window.ImageToPdf,
        encrypt: window.PDFEncrypt,
        watermark: window.PDFWatermark,
        rotate: window.PDFRotate,
        reorder: window.PDFReorder,
        htmlToPdf: window.HTMLToPDF
    };

    // DOM Elements
    const $ = id => document.getElementById(id);

    /**
     * Initialize the application
     */
    function init() {
        // Apply saved language
        const savedLang = localStorage.getItem('pdfbox-lang');
        if (savedLang) {
            $('langSwitcher').value = savedLang;
            currentLang = savedLang;
        }
        applyTranslations();

        // Render tool cards
        renderToolCards();

        // Event listeners
        $('langSwitcher').addEventListener('change', (e) => {
            switchLanguage(e.target.value);
        });

        $('themeToggle').addEventListener('click', toggleTheme);

        $('backBtn').addEventListener('click', goHome);

        $('selectFileBtn').addEventListener('click', () => $('fileInput').click());

        $('fileInput').addEventListener('change', (e) => {
            handleFiles(e.target.files);
        });

        $('clearFilesBtn').addEventListener('click', clearFiles);

        $('processBtn').addEventListener('click', startProcessing);

        // Drop zone events
        const dropZone = $('dropZone');
        dropZone.addEventListener('click', (e) => {
            if (e.target === $('selectFileBtn') || e.target.closest('#selectFileBtn')) return;
            if (currentTool && currentTool.acceptTypes) {
                $('fileInput').accept = currentTool.acceptTypes;
                $('fileInput').click();
            }
        });

        dropZone.addEventListener('dragover', (e) => {
            e.preventDefault();
            dropZone.classList.add('drop-zone-active');
        });

        dropZone.addEventListener('dragleave', () => {
            dropZone.classList.remove('drop-zone-active');
        });

        dropZone.addEventListener('drop', (e) => {
            e.preventDefault();
            dropZone.classList.remove('drop-zone-active');
            handleFiles(e.dataTransfer.files);
        });

        // Load saved theme
        if (localStorage.getItem('pdfbox-theme') === 'dark') {
            document.documentElement.classList.add('dark');
            $('sunIcon').classList.remove('hidden');
            $('moonIcon').classList.add('hidden');
        }

        // Check if we can use service worker
        if ('serviceWorker' in navigator) {
            // Service worker registration would go here for production
        }
    }

    /**
     * Open a specific tool
     * @param {string} toolId - Tool ID
     */
    window.openTool = function (toolId) {
        const tool = getTool(toolId);
        if (!tool) return;

        currentTool = tool;
        selectedFiles = [];

        // Update UI
        $('heroSection').classList.add('hidden');
        $('toolsGrid').classList.add('hidden');
        $('featuresSection').classList.add('hidden');
        $('toolWorkspace').classList.remove('hidden');

        // Set tool header
        $('toolIcon').className = `w-14 h-14 rounded-xl flex items-center justify-center text-3xl shadow-sm ${tool.bgLight}`;
        $('toolIcon').textContent = tool.icon;
        $('toolTitle').textContent = getToolTitle(tool);
        $('toolDesc').textContent = getToolDesc(tool);

        // Configure file input
        $('fileInput').accept = tool.acceptTypes;
        $('fileInput').multiple = tool.multiple;

        // Show/hide drop zone based on tool
        if (tool.minFiles === 0) {
            // HTML to PDF doesn't need file input
            $('dropZone').classList.add('hidden');
        } else {
            $('dropZone').classList.remove('hidden');
        }

        // Reset sections
        $('fileList').classList.add('hidden');
        $('fileItems').innerHTML = '';
        $('toolOptions').classList.add('hidden');
        $('optionsContent').innerHTML = '';
        $('processSection').classList.add('hidden');
        $('progressSection').classList.add('hidden');
        $('resultSection').classList.add('hidden');
        $('errorSection').classList.add('hidden');

        // Load tool options
        const processor = PROCESSORS[toolId];
        if (processor && processor.getOptionsHTML) {
            const optionsHTML = processor.getOptionsHTML();
            if (optionsHTML) {
                $('optionsContent').innerHTML = optionsHTML;
                $('toolOptions').classList.remove('hidden');
                if (processor.initOptions) {
                    processor.initOptions();
                }
            }
        }

        // For tools that need file-based init (like reorder)
        if (toolId === 'reorder') {
            // Will init after file selection
        }

        // Show process button for HTML to PDF immediately
        if (tool.minFiles === 0) {
            $('processSection').classList.remove('hidden');
        }

        // Scroll to top
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    /**
     * Navigate back to home
     */
    function goHome() {
        currentTool = null;
        selectedFiles = [];

        $('heroSection').classList.remove('hidden');
        $('toolsGrid').classList.remove('hidden');
        $('featuresSection').classList.remove('hidden');
        $('toolWorkspace').classList.add('hidden');

        // Reset file input
        $('fileInput').value = '';
        $('fileInput').accept = '';

        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    /**
     * Handle file selection
     * @param {FileList} fileList - Selected files
     */
    function handleFiles(fileList) {
        if (!fileList || fileList.length === 0) return;
        if (!currentTool) return;

        const newFiles = Array.from(fileList);

        // Validate file types
        if (currentTool.acceptMime.length > 0) {
            for (const file of newFiles) {
                if (!currentTool.acceptMime.includes(file.type) && !file.name.match(/\.(pdf|png|jpe?g|webp|bmp|gif)$/i)) {
                    showToast(`Unsupported file type: ${file.name}`, 'error');
                    return;
                }
            }
        }

        // Handle single file tools
        if (!currentTool.multiple) {
            selectedFiles = [newFiles[0]];
        } else {
            selectedFiles = selectedFiles.concat(newFiles);
        }

        renderFileList();

        // Check minimum file requirement
        if (selectedFiles.length >= currentTool.minFiles) {
            $('processSection').classList.remove('hidden');
        }

        // Init reorder page list if applicable
        if (currentTool.id === 'reorder' && PROCESSORS.reorder && PROCESSORS.reorder.initOptions) {
            PROCESSORS.reorder.initOptions(selectedFiles);
        }

        showToast(t('toast.fileAdded'), 'success');
    }

    /**
     * Render the file list
     */
    function renderFileList() {
        if (selectedFiles.length === 0) {
            $('fileList').classList.add('hidden');
            $('processSection').classList.add('hidden');
            return;
        }

        $('fileList').classList.remove('hidden');
        $('fileItems').innerHTML = selectedFiles.map((file, index) => `
            <div class="file-item flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                <div class="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center text-lg">
                    ${file.type === 'application/pdf' ? '📄' : '🖼️'}
                </div>
                <div class="flex-1 min-w-0">
                    <p class="text-sm font-medium text-gray-900 truncate">${file.name}</p>
                    <p class="text-xs text-gray-500">${formatFileSize(file.size)}</p>
                </div>
                <button onclick="removeFile(${index})" class="p-1.5 rounded-lg hover:bg-red-100 text-gray-400 hover:text-red-500 transition-colors" title="${t('file.remove')}">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>
                </button>
            </div>
        `).join('');
    }

    /**
     * Remove a file from the list
     * @param {number} index - File index
     */
    window.removeFile = function (index) {
        selectedFiles.splice(index, 1);
        renderFileList();
        showToast(t('toast.fileRemoved'), 'info');
    };

    /**
     * Clear all files
     */
    function clearFiles() {
        selectedFiles = [];
        $('fileInput').value = '';
        renderFileList();
    }

    /**
     * Start processing files
     */
    async function startProcessing() {
        if (isProcessing) return;
        if (!currentTool) return;

        const processor = PROCESSORS[currentTool.id];
        if (!processor) {
            showToast('Tool not found', 'error');
            return;
        }

        // Validate file count
        if (currentTool.minFiles > 0 && selectedFiles.length < currentTool.minFiles) {
            showToast(t('toast.noFile'), 'error');
            return;
        }

        // Validate options
        if (processor.validateOptions && !processor.validateOptions()) {
            return;
        }

        isProcessing = true;
        $('processBtn').disabled = true;
        $('errorSection').classList.add('hidden');
        $('resultSection').classList.add('hidden');
        $('progressSection').classList.remove('hidden');
        $('progressBar').style.width = '0%';
        $('progressBar').classList.add('progress-active');
        $('progressText').textContent = '0%';
        $('progressDetail').textContent = '';

        try {
            // Get options
            let options = {};
            if (processor.getSplitOptions) options = processor.getSplitOptions();
            else if (processor.getCompressOptions) options = processor.getCompressOptions();
            else if (processor.getToImageOptions) options = processor.getToImageOptions();
            else if (processor.getToPdfOptions) options = processor.getToPdfOptions();
            else if (processor.getEncryptOptions) options = processor.getEncryptOptions();
            else if (processor.getWatermarkOptions) options = processor.getWatermarkOptions();
            else if (processor.getRotateOptions) options = processor.getRotateOptions();
            else if (processor.getReorderOptions) options = processor.getReorderOptions();
            else if (processor.getHtmlToPdfOptions) options = processor.getHtmlToPdfOptions();

            // Process
            const onProgress = (pct) => {
                $('progressBar').style.width = pct + '%';
                $('progressText').textContent = pct + '%';
            };

            const result = await processor.process(selectedFiles, options, onProgress);

            // Show result
            $('progressSection').classList.add('hidden');
            $('progressBar').classList.remove('progress-active');

            if (Array.isArray(result)) {
                // Multiple output files
                $('resultInfo').textContent = `${result.length} files generated`;
                $('resultFiles').innerHTML = result.map((r, i) => `
                    <div class="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                        <div class="flex items-center gap-3">
                            <span class="text-lg">📄</span>
                            <span class="text-sm font-medium text-gray-700">${r.name}</span>
                            <span class="text-xs text-gray-400">(${formatFileSize(r.blob.size)})</span>
                        </div>
                        <button onclick="downloadResult(${i})" class="px-4 py-1.5 bg-green-500 text-white rounded-lg hover:bg-green-600 text-sm font-medium transition-colors">
                            ${t('download')}
                        </button>
                    </div>
                `).join('');

                if (result.length > 1) {
                    $('resultFiles').innerHTML += `
                        <button onclick="downloadAllResults()" class="w-full mt-2 px-4 py-2 bg-green-100 text-green-700 rounded-lg hover:bg-green-200 text-sm font-medium transition-colors">
                            ${t('downloadAll')} (${result.length})
                        </button>
                    `;
                }

                // Store results for download
                window._resultFiles = result;
            } else {
                // Single output file
                $('resultInfo').textContent = result.info || `${result.name} (${formatFileSize(result.blob.size)})`;
                $('resultFiles').innerHTML = `
                    <div class="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                        <div class="flex items-center gap-3">
                            <span class="text-lg">📄</span>
                            <span class="text-sm font-medium text-gray-700">${result.name}</span>
                            <span class="text-xs text-gray-400">(${formatFileSize(result.blob.size)})</span>
                        </div>
                        <button onclick="downloadResult(0)" class="px-4 py-1.5 bg-green-500 text-white rounded-lg hover:bg-green-600 text-sm font-medium transition-colors">
                            ${t('download')}
                        </button>
                    </div>
                `;
                window._resultFiles = [result];
            }

            $('resultSection').classList.remove('hidden');
            showToast(t('toast.complete'), 'success');

        } catch (error) {
            $('progressSection').classList.add('hidden');
            $('progressBar').classList.remove('progress-active');
            $('errorMsg').textContent = error.message;
            $('errorSection').classList.remove('hidden');
            showToast(t('toast.error') + ': ' + error.message, 'error');
            console.error('Processing error:', error);
        } finally {
            isProcessing = false;
            $('processBtn').disabled = false;
        }
    }

    /**
     * Download a result file
     * @param {number} index - Result index
     */
    window.downloadResult = function (index) {
        if (!window._resultFiles || !window._resultFiles[index]) return;
        const { blob, name } = window._resultFiles[index];
        downloadBlob(blob, name);
    };

    /**
     * Download all result files
     */
    window.downloadAllResults = function () {
        if (!window._resultFiles) return;
        downloadMultipleBlobs(window._resultFiles.map(f => ({ blob: f.blob, name: f.name })));
    };

    /**
     * Toggle dark/light theme
     */
    function toggleTheme() {
        const isDark = document.documentElement.classList.toggle('dark');
        localStorage.setItem('pdfbox-theme', isDark ? 'dark' : 'light');
        $('sunIcon').classList.toggle('hidden', !isDark);
        $('moonIcon').classList.toggle('hidden', isDark);
    }

    // Initialize on DOM ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

})();
