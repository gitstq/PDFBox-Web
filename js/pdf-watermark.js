/**
 * PDFBox Web - PDF Watermark Tool
 * Adds text watermarks to PDF pages
 */

const PDFWatermark = {
    getOptionsHTML() {
        return `
            <div class="space-y-4">
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">${t('option.watermarkText')}</label>
                    <input type="text" id="watermarkText" value="CONFIDENTIAL" placeholder="Enter watermark text" class="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 text-sm">
                </div>
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">${t('option.watermarkSize')}</label>
                    <select id="watermarkSize" class="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 text-sm">
                        <option value="small">Small (24pt)</option>
                        <option value="medium" selected>Medium (36pt)</option>
                        <option value="large">Large (48pt)</option>
                    </select>
                </div>
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">${t('option.watermarkOpacity')}</label>
                    <div class="flex items-center gap-4">
                        <input type="range" id="watermarkOpacity" min="0.05" max="0.5" step="0.05" value="0.15" class="flex-1">
                        <span id="opacityValue" class="text-sm font-mono text-gray-600 w-10 text-right">15%</span>
                    </div>
                </div>
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">Color</label>
                    <input type="color" id="watermarkColor" value="#999999" class="w-12 h-10 rounded border border-gray-300 cursor-pointer">
                </div>
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">Rotation</label>
                    <select id="watermarkRotation" class="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 text-sm">
                        <option value="-45">-45° (Diagonal Left)</option>
                        <option value="0">0° (Horizontal)</option>
                        <option value="45" selected>45° (Diagonal Right)</option>
                        <option value="90">90° (Vertical)</option>
                    </select>
                </div>
            </div>
        `;
    },

    initOptions() {
        const slider = document.getElementById('watermarkOpacity');
        const value = document.getElementById('opacityValue');
        if (slider && value) {
            slider.addEventListener('input', () => {
                value.textContent = Math.round(slider.value * 100) + '%';
            });
        }
    },

    validateOptions() {
        const text = document.getElementById('watermarkText').value.trim();
        if (!text) {
            showToast('Please enter watermark text', 'error');
            return false;
        }
        return true;
    },

    getWatermarkOptions() {
        const colorHex = document.getElementById('watermarkColor').value;
        const r = parseInt(colorHex.slice(1, 3), 16);
        const g = parseInt(colorHex.slice(3, 5), 16);
        const b = parseInt(colorHex.slice(5, 7), 16);
        const opacity = parseFloat(document.getElementById('watermarkOpacity').value);

        return {
            text: document.getElementById('watermarkText').value.trim(),
            size: document.getElementById('watermarkSize').value,
            opacity,
            color: { r, g, b },
            rotation: parseInt(document.getElementById('watermarkRotation').value, 10)
        };
    },

    async process(files, options, onProgress) {
        onProgress(10);
        const data = await readFileAsArrayBuffer(files[0]);
        const pdfDoc = await PDFLib.PDFDocument.load(data, { ignoreEncryption: true });
        const pages = pdfDoc.getPages();
        const totalPages = pages.length;

        const font = await pdfDoc.embedFont(PDFLib.StandardFonts.Helvetica);
        const text = options.text;
        const opacity = options.opacity;

        // Font size mapping
        const sizeMap = { small: 24, medium: 36, large: 48 };
        const fontSize = sizeMap[options.size] || 36;

        for (let i = 0; i < totalPages; i++) {
            onProgress(10 + Math.round((i / totalPages) * 80));
            const page = pages[i];
            const { width, height } = page.getSize();

            // Draw watermark text at center, rotated
            const textWidth = font.widthOfTextAtSize(text, fontSize);
            const x = (width - textWidth) / 2;
            const y = height / 2;

            page.drawText(text, {
                x,
                y,
                size: fontSize,
                font,
                color: PDFLib.rgb(options.color.r / 255, options.color.g / 255, options.color.b / 255),
                opacity,
                rotate: PDFLib.degrees(options.rotation),
            });
        }

        onProgress(95);
        const pdfBytes = await pdfDoc.save();
        onProgress(100);

        const blob = new Blob([pdfBytes], { type: 'application/pdf' });
        return {
            blob,
            name: files[0].name.replace(/\.pdf$/i, '_watermarked.pdf')
        };
    }
};

window.PDFWatermark = PDFWatermark;
