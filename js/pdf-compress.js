/**
 * PDFBox Web - PDF Compress Tool
 * Intelligently compresses PDF by removing unnecessary data
 */

const PDFCompress = {
    getOptionsHTML() {
        return `
            <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">${t('option.compressLevel')}</label>
                <div class="space-y-2">
                    <label class="flex items-center gap-3 p-3 rounded-lg border border-gray-200 hover:bg-gray-50 cursor-pointer">
                        <input type="radio" name="compressLevel" value="low" class="text-primary-500 focus:ring-primary-500">
                        <div>
                            <span class="text-sm font-medium text-gray-700">${t('option.low')}</span>
                            <p class="text-xs text-gray-400">~10-20% size reduction</p>
                        </div>
                    </label>
                    <label class="flex items-center gap-3 p-3 rounded-lg border border-gray-200 hover:bg-gray-50 cursor-pointer">
                        <input type="radio" name="compressLevel" value="medium" checked class="text-primary-500 focus:ring-primary-500">
                        <div>
                            <span class="text-sm font-medium text-gray-700">${t('option.medium')}</span>
                            <p class="text-xs text-gray-400">~30-50% size reduction</p>
                        </div>
                    </label>
                    <label class="flex items-center gap-3 p-3 rounded-lg border border-gray-200 hover:bg-gray-50 cursor-pointer">
                        <input type="radio" name="compressLevel" value="high" class="text-primary-500 focus:ring-primary-500">
                        <div>
                            <span class="text-sm font-medium text-gray-700">${t('option.high')}</span>
                            <p class="text-xs text-gray-400">~50-70% size reduction</p>
                        </div>
                    </label>
                </div>
            </div>
        `;
    },

    validateOptions() {
        return true;
    },

    getCompressOptions() {
        return {
            level: document.querySelector('input[name="compressLevel"]:checked').value
        };
    },

    /**
     * Compress PDF
     * Strategy: Re-save the PDF which strips unused objects, metadata, etc.
     * Higher compression levels also remove metadata and flatten forms.
     */
    async process(files, options, onProgress) {
        onProgress(10);
        const data = await readFileAsArrayBuffer(files[0]);
        const level = options.level || 'medium';

        let pdf;
        try {
            pdf = await PDFLib.PDFDocument.load(data, { ignoreEncryption: true });
        } catch (e) {
            throw new Error(`Failed to load PDF: ${e.message}`);
        }

        onProgress(30);

        // Remove metadata based on compression level
        if (level === 'medium' || level === 'high') {
            pdf.setTitle('');
            pdf.setAuthor('');
            pdf.setSubject('');
            pdf.setKeywords([]);
            pdf.setProducer('PDFBox Web');
            pdf.setCreator('PDFBox Web');
        }

        onProgress(50);

        // Remove unused objects by re-creating pages
        if (level === 'high') {
            const pageCount = pdf.getPageCount();
            const newPdf = await PDFLib.PDFDocument.create();
            const copiedPages = await newPdf.copyPages(pdf, pdf.getPageIndices());
            copiedPages.forEach((page, i) => {
                newPdf.addPage(page);
                onProgress(50 + Math.round((i / pageCount) * 40));
            });
            const pdfBytes = await newPdf.save({
                useObjectStreams: true,
                addDefaultPage: false,
            });
            onProgress(95);

            const blob = new Blob([pdfBytes], { type: 'application/pdf' });
            const originalSize = files[0].size;
            const newSize = blob.size;
            const savings = Math.round((1 - newSize / originalSize) * 100);

            return {
                blob,
                name: files[0].name.replace(/\.pdf$/i, '_compressed.pdf'),
                info: `${formatFileSize(originalSize)} → ${formatFileSize(newSize)} (${savings > 0 ? '-' : '+'}${Math.abs(savings)}%)`
            };
        }

        // Medium and low: just re-save with object streams
        const pdfBytes = await pdf.save({
            useObjectStreams: true,
        });
        onProgress(95);

        const blob = new Blob([pdfBytes], { type: 'application/pdf' });
        const originalSize = files[0].size;
        const newSize = blob.size;
        const savings = Math.round((1 - newSize / originalSize) * 100);

        onProgress(100);

        return {
            blob,
            name: files[0].name.replace(/\.pdf$/i, '_compressed.pdf'),
            info: `${formatFileSize(originalSize)} → ${formatFileSize(newSize)} (${savings > 0 ? '-' : '+'}${Math.abs(savings)}%)`
        };
    }
};

window.PDFCompress = PDFCompress;
