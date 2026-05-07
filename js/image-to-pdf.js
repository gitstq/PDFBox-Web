/**
 * PDFBox Web - Image to PDF Tool
 * Combines multiple images into a single PDF
 */

const ImageToPdf = {
    getOptionsHTML() {
        return `
            <div class="space-y-4">
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">${t('option.pageSize')}</label>
                    <select id="imgPageSize" class="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 text-sm">
                        <option value="fit">Fit to Image Size</option>
                        <option value="a4">A4 (210 × 297 mm)</option>
                        <option value="letter">Letter (8.5 × 11 in)</option>
                        <option value="a3">A3 (297 × 420 mm)</option>
                    </select>
                </div>
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">Margin (px)</label>
                    <input type="number" id="imgMargin" value="0" min="0" max="100" class="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 text-sm">
                </div>
            </div>
        `;
    },

    validateOptions() {
        return true;
    },

    getToPdfOptions() {
        return {
            pageSize: document.getElementById('imgPageSize').value,
            margin: parseInt(document.getElementById('imgMargin').value || '0', 10)
        };
    },

    async process(files, options, onProgress) {
        const pdfDoc = await PDFLib.PDFDocument.create();
        const pageSize = options.pageSize || 'fit';
        const margin = options.margin || 0;

        for (let i = 0; i < files.length; i++) {
            onProgress(Math.round((i / files.length) * 90));

            const dataUrl = await readFileAsDataURL(files[i]);
            
            let image;
            const type = files[i].type;
            if (type === 'image/png') {
                image = await pdfDoc.embedPng(dataUrl);
            } else if (type === 'image/jpeg' || type === 'image/jpg') {
                image = await pdfDoc.embedJpg(dataUrl);
            } else {
                // Convert other formats to PNG via canvas
                const imgBitmap = await createImageBitmap(files[i]);
                const canvas = document.createElement('canvas');
                canvas.width = imgBitmap.width;
                canvas.height = imgBitmap.height;
                const ctx = canvas.getContext('2d');
                ctx.drawImage(imgBitmap, 0, 0);
                const pngDataUrl = canvas.toDataURL('image/png');
                image = await pdfDoc.embedPng(pngDataUrl);
            }

            const imgWidth = image.width;
            const imgHeight = image.height;

            let pageWidth, pageHeight;
            if (pageSize === 'fit') {
                pageWidth = imgWidth + margin * 2;
                pageHeight = imgHeight + margin * 2;
            } else if (pageSize === 'a4') {
                pageWidth = 595.28;
                pageHeight = 841.89;
            } else if (pageSize === 'letter') {
                pageWidth = 612;
                pageHeight = 792;
            } else if (pageSize === 'a3') {
                pageWidth = 841.89;
                pageHeight = 1190.55;
            }

            const page = pdfDoc.addPage([pageWidth, pageHeight]);

            if (pageSize === 'fit') {
                page.drawImage(image, {
                    x: margin,
                    y: margin,
                    width: imgWidth,
                    height: imgHeight,
                });
            } else {
                // Scale image to fit within page with margins
                const availWidth = pageWidth - margin * 2;
                const availHeight = pageHeight - margin * 2;
                const scale = Math.min(availWidth / imgWidth, availHeight / imgHeight);
                const drawWidth = imgWidth * scale;
                const drawHeight = imgHeight * scale;
                const x = margin + (availWidth - drawWidth) / 2;
                const y = margin + (availHeight - drawHeight) / 2;
                page.drawImage(image, { x, y, width: drawWidth, height: drawHeight });
            }
        }

        onProgress(95);
        const pdfBytes = await pdfDoc.save();
        onProgress(100);

        const blob = new Blob([pdfBytes], { type: 'application/pdf' });
        return {
            blob,
            name: 'images_combined.pdf'
        };
    }
};

window.ImageToPdf = ImageToPdf;
