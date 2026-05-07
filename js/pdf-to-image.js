/**
 * PDFBox Web - PDF to Image Tool
 * Converts PDF pages to PNG/JPG images using PDF.js
 */

const PDFToImage = {
    getOptionsHTML() {
        return `
            <div class="space-y-4">
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">${t('option.imageFormat')}</label>
                    <select id="imageFormat" class="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 text-sm">
                        <option value="png">PNG (Lossless)</option>
                        <option value="jpeg">JPEG (Smaller)</option>
                        <option value="webp">WebP (Modern)</option>
                    </select>
                </div>
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">${t('option.imageQuality')} (JPEG/WebP)</label>
                    <div class="flex items-center gap-4">
                        <input type="range" id="imageQuality" min="0.5" max="1" step="0.1" value="0.9" class="flex-1">
                        <span id="qualityValue" class="text-sm font-mono text-gray-600 w-10 text-right">90%</span>
                    </div>
                </div>
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">DPI (Resolution)</label>
                    <select id="imageDPI" class="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 text-sm">
                        <option value="1">1x (72 DPI - Fast)</option>
                        <option value="2" selected>2x (144 DPI - Balanced)</option>
                        <option value="3">3x (216 DPI - High Quality)</option>
                    </select>
                </div>
            </div>
        `;
    },

    initOptions() {
        const qualitySlider = document.getElementById('imageQuality');
        const qualityValue = document.getElementById('qualityValue');
        if (qualitySlider && qualityValue) {
            qualitySlider.addEventListener('input', () => {
                qualityValue.textContent = Math.round(qualitySlider.value * 100) + '%';
            });
        }
    },

    validateOptions() {
        return true;
    },

    getToImageOptions() {
        return {
            format: document.getElementById('imageFormat').value,
            quality: parseFloat(document.getElementById('imageQuality').value),
            scale: parseFloat(document.getElementById('imageDPI').value)
        };
    },

    async process(files, options, onProgress) {
        // Set up PDF.js worker
        pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';

        const data = await readFileAsArrayBuffer(files[0]);
        const format = options.format || 'png';
        const quality = options.quality || 0.9;
        const scale = options.scale || 2;
        const mimeType = format === 'png' ? 'image/png' : format === 'webp' ? 'image/webp' : 'image/jpeg';

        const pdf = await pdfjsLib.getDocument({ data: new Uint8Array(data) }).promise;
        const totalPages = pdf.numPages;
        const baseName = files[0].name.replace(/\.pdf$/i, '');
        const results = [];

        for (let i = 1; i <= totalPages; i++) {
            onProgress(Math.round((i / totalPages) * 95));
            const page = await pdf.getPage(i);
            const viewport = page.getViewport({ scale });

            const canvas = document.createElement('canvas');
            canvas.width = viewport.width;
            canvas.height = viewport.height;
            const ctx = canvas.getContext('2d');

            await page.render({ canvasContext: ctx, viewport }).promise;

            const blob = await new Promise(resolve => {
                canvas.toBlob(resolve, mimeType, quality);
            });

            results.push({
                blob,
                name: `${baseName}_page_${i}.${format}`
            });
        }

        onProgress(100);
        return results;
    }
};

window.PDFToImage = PDFToImage;
