/**
 * PDFBox Web - PDF Merge Tool
 * Combines multiple PDF files into a single document
 */

const PDFMerge = {
    /**
     * Get tool-specific options HTML
     * @returns {string} Options HTML
     */
    getOptionsHTML() {
        return '';
    },

    /**
     * Validate options before processing
     * @returns {boolean} Whether options are valid
     */
    validateOptions() {
        return true;
    },

    /**
     * Merge multiple PDF files
     * @param {File[]} files - PDF files to merge
     * @param {Object} options - Merge options
     * @param {Function} onProgress - Progress callback (0-100)
     * @returns {Promise<{blob: Blob, name: string}>} Merged PDF
     */
    async process(files, options, onProgress) {
        const mergedPdf = await PDFLib.PDFDocument.create();
        const totalFiles = files.length;

        for (let i = 0; i < totalFiles; i++) {
            onProgress(Math.round((i / totalFiles) * 90));

            const data = await readFileAsArrayBuffer(files[i]);
            let pdf;
            try {
                pdf = await PDFLib.PDFDocument.load(data, { ignoreEncryption: true });
            } catch (e) {
                throw new Error(`Failed to load PDF: ${files[i].name} - ${e.message}`);
            }

            const pages = await mergedPdf.copyPages(pdf, pdf.getPageIndices());
            pages.forEach(page => mergedPdf.addPage(page));
        }

        onProgress(95);
        const pdfBytes = await mergedPdf.save();
        onProgress(100);

        const blob = new Blob([pdfBytes], { type: 'application/pdf' });
        const name = 'merged.pdf';

        return { blob, name };
    }
};

// Register tool
window.PDFMerge = PDFMerge;
