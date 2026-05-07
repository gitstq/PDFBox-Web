/**
 * PDFBox Web - PDF Split Tool
 * Splits a PDF file by page ranges
 */

const PDFSplit = {
    /**
     * Get tool-specific options HTML
     * @returns {string} Options HTML
     */
    getOptionsHTML() {
        return `
            <div class="space-y-4">
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">${t('option.splitMode')}</label>
                    <div class="space-y-2">
                        <label class="flex items-center gap-3 p-3 rounded-lg border border-gray-200 hover:bg-gray-50 cursor-pointer">
                            <input type="radio" name="splitMode" value="each" checked class="text-primary-500 focus:ring-primary-500">
                            <span class="text-sm text-gray-700">${t('option.splitEach')}</span>
                        </label>
                        <label class="flex items-center gap-3 p-3 rounded-lg border border-gray-200 hover:bg-gray-50 cursor-pointer">
                            <input type="radio" name="splitMode" value="range" class="text-primary-500 focus:ring-primary-500">
                            <span class="text-sm text-gray-700">${t('option.splitRange')}</span>
                        </label>
                        <label class="flex items-center gap-3 p-3 rounded-lg border border-gray-200 hover:bg-gray-50 cursor-pointer">
                            <input type="radio" name="splitMode" value="size" class="text-primary-500 focus:ring-primary-500">
                            <span class="text-sm text-gray-700">${t('option.splitSize')}</span>
                        </label>
                    </div>
                </div>
                <div id="rangeInput" class="hidden">
                    <label class="block text-sm font-medium text-gray-700 mb-2">${t('option.pageRange')}</label>
                    <input type="text" id="pageRange" placeholder="1-3,5,7-9" class="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 text-sm">
                </div>
                <div id="sizeInput" class="hidden">
                    <label class="block text-sm font-medium text-gray-700 mb-2">${t('option.splitSize')}</label>
                    <input type="number" id="splitSize" value="1" min="1" class="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 text-sm">
                </div>
            </div>
        `;
    },

    /**
     * Initialize option event listeners
     */
    initOptions() {
        const radios = document.querySelectorAll('input[name="splitMode"]');
        radios.forEach(radio => {
            radio.addEventListener('change', () => {
                document.getElementById('rangeInput').classList.toggle('hidden', radio.value !== 'range');
                document.getElementById('sizeInput').classList.toggle('hidden', radio.value !== 'size');
            });
        });
    },

    /**
     * Validate options
     * @returns {boolean}
     */
    validateOptions() {
        const mode = document.querySelector('input[name="splitMode"]:checked').value;
        if (mode === 'range') {
            const range = document.getElementById('pageRange').value.trim();
            if (!range) {
                showToast(t('toast.invalidRange'), 'error');
                return false;
            }
        }
        return true;
    },

    /**
     * Get split options
     * @returns {Object} Split options
     */
    getSplitOptions() {
        const mode = document.querySelector('input[name="splitMode"]:checked').value;
        return {
            mode,
            range: document.getElementById('pageRange')?.value.trim() || '',
            size: parseInt(document.getElementById('splitSize')?.value || '1', 10)
        };
    },

    /**
     * Split PDF
     * @param {File[]} files - Single PDF file
     * @param {Object} options - Split options
     * @param {Function} onProgress - Progress callback
     * @returns {Promise<Array<{blob: Blob, name: string}>>} Split PDFs
     */
    async process(files, options, onProgress) {
        const data = await readFileAsArrayBuffer(files[0]);
        const sourcePdf = await PDFLib.PDFDocument.load(data, { ignoreEncryption: true });
        const totalPages = sourcePdf.getPageCount();
        const baseName = files[0].name.replace(/\.pdf$/i, '');
        const results = [];

        const mode = options.mode || 'each';

        if (mode === 'each') {
            // Split each page
            for (let i = 0; i < totalPages; i++) {
                onProgress(Math.round((i / totalPages) * 95));
                const newPdf = await PDFLib.PDFDocument.create();
                const [page] = await newPdf.copyPages(sourcePdf, [i]);
                newPdf.addPage(page);
                const pdfBytes = await newPdf.save();
                results.push({
                    blob: new Blob([pdfBytes], { type: 'application/pdf' }),
                    name: `${baseName}_page_${i + 1}.pdf`
                });
            }
        } else if (mode === 'range') {
            // Split by range
            const pages = parsePageRange(options.range, totalPages);
            const newPdf = await PDFLib.PDFDocument.create();
            for (let i = 0; i < pages.length; i++) {
                onProgress(Math.round((i / pages.length) * 95));
                const [page] = await newPdf.copyPages(sourcePdf, [pages[i] - 1]);
                newPdf.addPage(page);
            }
            const pdfBytes = await newPdf.save();
            results.push({
                blob: new Blob([pdfBytes], { type: 'application/pdf' }),
                name: `${baseName}_split.pdf`
            });
        } else if (mode === 'size') {
            // Split by size (every N pages)
            const size = Math.max(1, options.size || 1);
            let partNum = 1;
            for (let start = 0; start < totalPages; start += size) {
                onProgress(Math.round((start / totalPages) * 95));
                const end = Math.min(start + size, totalPages);
                const newPdf = await PDFLib.PDFDocument.create();
                const indices = [];
                for (let i = start; i < end; i++) indices.push(i);
                const copiedPages = await newPdf.copyPages(sourcePdf, indices);
                copiedPages.forEach(p => newPdf.addPage(p));
                const pdfBytes = await newPdf.save();
                results.push({
                    blob: new Blob([pdfBytes], { type: 'application/pdf' }),
                    name: `${baseName}_part_${partNum}.pdf`
                });
                partNum++;
            }
        }

        onProgress(100);
        return results;
    }
};

window.PDFSplit = PDFSplit;
