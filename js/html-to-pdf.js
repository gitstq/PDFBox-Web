/**
 * PDFBox Web - HTML to PDF Tool
 * Converts HTML content to PDF using jsPDF
 */

const HTMLToPDF = {
    getOptionsHTML() {
        return `
            <div class="space-y-4">
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">${t('option.htmlContent')}</label>
                    <textarea id="htmlContent" rows="10" placeholder="<h1>Hello World</h1>&#10;<p>This is a test.</p>" class="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 text-sm font-mono"></textarea>
                </div>
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">${t('option.pageSize')}</label>
                    <select id="htmlPageSize" class="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 text-sm">
                        <option value="a4">A4</option>
                        <option value="letter">Letter</option>
                        <option value="a3">A3</option>
                        <option value="legal">Legal</option>
                    </select>
                </div>
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">Margin (mm)</label>
                    <input type="number" id="htmlMargin" value="10" min="0" max="50" class="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 text-sm">
                </div>
            </div>
        `;
    },

    validateOptions() {
        const html = document.getElementById('htmlContent').value.trim();
        if (!html) {
            showToast('Please enter HTML content', 'error');
            return false;
        }
        return true;
    },

    getHtmlToPdfOptions() {
        return {
            html: document.getElementById('htmlContent').value,
            pageSize: document.getElementById('htmlPageSize').value,
            margin: parseInt(document.getElementById('htmlMargin').value || '10', 10)
        };
    },

    async process(files, options, onProgress) {
        onProgress(10);
        const { jsPDF } = window.jspdf;

        const pageSize = options.pageSize || 'a4';
        const margin = options.margin || 10;
        const html = options.html;

        // Create a temporary container to render HTML
        const container = document.createElement('div');
        container.style.position = 'absolute';
        container.style.left = '-9999px';
        container.style.top = '0';
        container.style.width = pageSize === 'a4' ? '210mm' : pageSize === 'letter' ? '8.5in' : pageSize === 'a3' ? '297mm' : '8.5in';
        container.style.background = 'white';
        container.style.padding = margin + 'mm';
        container.style.boxSizing = 'border-box';
        container.innerHTML = html;
        document.body.appendChild(container);

        onProgress(30);

        try {
            // Use html2canvas to capture the HTML
            const canvas = await html2canvas(container, {
                scale: 2,
                useCORS: true,
                logging: false,
                backgroundColor: '#ffffff'
            });

            document.body.removeChild(container);
            onProgress(60);

            const imgData = canvas.toDataURL('image/jpeg', 0.95);
            const pdf = new jsPDF({
                orientation: canvas.width > canvas.height ? 'landscape' : 'portrait',
                unit: 'mm',
                format: pageSize
            });

            const pageWidth = pdf.internal.pageSize.getWidth();
            const pageHeight = pdf.internal.pageSize.getHeight();
            const imgWidth = pageWidth - margin * 2;
            const imgHeight = (canvas.height * imgWidth) / canvas.width;

            // Handle multi-page content
            let heightLeft = imgHeight;
            let position = margin;
            let pageNum = 0;

            pdf.addImage(imgData, 'JPEG', margin, position, imgWidth, imgHeight);
            heightLeft -= (pageHeight - margin * 2);

            while (heightLeft > 0) {
                pageNum++;
                onProgress(60 + Math.min(pageNum * 10, 30));
                position = margin - (pageHeight - margin * 2) * pageNum;
                pdf.addPage();
                pdf.addImage(imgData, 'JPEG', margin, position, imgWidth, imgHeight);
                heightLeft -= (pageHeight - margin * 2);
            }

            onProgress(95);
            const blob = pdf.output('blob');
            onProgress(100);

            return {
                blob,
                name: 'html_converted.pdf'
            };
        } catch (e) {
            document.body.removeChild(container);
            throw new Error(`HTML to PDF conversion failed: ${e.message}`);
        }
    }
};

window.HTMLToPDF = HTMLToPDF;
