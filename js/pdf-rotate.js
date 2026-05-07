/**
 * PDFBox Web - PDF Rotate Tool
 * Rotates PDF pages
 */

const PDFRotate = {
    getOptionsHTML() {
        return `
            <div class="space-y-4">
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">${t('option.rotateAngle')}</label>
                    <div class="grid grid-cols-3 gap-3">
                        <label class="flex flex-col items-center gap-2 p-4 rounded-lg border border-gray-200 hover:bg-gray-50 cursor-pointer">
                            <input type="radio" name="rotateAngle" value="90" checked class="text-primary-500 focus:ring-primary-500">
                            <span class="text-2xl">↻</span>
                            <span class="text-xs text-gray-600">${t('option.angle90')}</span>
                        </label>
                        <label class="flex flex-col items-center gap-2 p-4 rounded-lg border border-gray-200 hover:bg-gray-50 cursor-pointer">
                            <input type="radio" name="rotateAngle" value="180" class="text-primary-500 focus:ring-primary-500">
                            <span class="text-2xl">↕</span>
                            <span class="text-xs text-gray-600">${t('option.angle180')}</span>
                        </label>
                        <label class="flex flex-col items-center gap-2 p-4 rounded-lg border border-gray-200 hover:bg-gray-50 cursor-pointer">
                            <input type="radio" name="rotateAngle" value="270" class="text-primary-500 focus:ring-primary-500">
                            <span class="text-2xl">↺</span>
                            <span class="text-xs text-gray-600">${t('option.angle270')}</span>
                        </label>
                    </div>
                </div>
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">Apply to</label>
                    <div class="space-y-2">
                        <label class="flex items-center gap-3 p-3 rounded-lg border border-gray-200 hover:bg-gray-50 cursor-pointer">
                            <input type="radio" name="rotateScope" value="all" checked class="text-primary-500 focus:ring-primary-500">
                            <span class="text-sm text-gray-700">All Pages</span>
                        </label>
                        <label class="flex items-center gap-3 p-3 rounded-lg border border-gray-200 hover:bg-gray-50 cursor-pointer">
                            <input type="radio" name="rotateScope" value="range" class="text-primary-500 focus:ring-primary-500">
                            <span class="text-sm text-gray-700">Specific Pages</span>
                        </label>
                    </div>
                </div>
                <div id="rotateRangeInput" class="hidden">
                    <label class="block text-sm font-medium text-gray-700 mb-1">${t('option.pageRange')}</label>
                    <input type="text" id="rotatePageRange" placeholder="1-3,5,7-9" class="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 text-sm">
                </div>
            </div>
        `;
    },

    initOptions() {
        const radios = document.querySelectorAll('input[name="rotateScope"]');
        radios.forEach(radio => {
            radio.addEventListener('change', () => {
                document.getElementById('rotateRangeInput').classList.toggle('hidden', radio.value !== 'range');
            });
        });
    },

    validateOptions() {
        const scope = document.querySelector('input[name="rotateScope"]:checked').value;
        if (scope === 'range') {
            const range = document.getElementById('rotatePageRange').value.trim();
            if (!range) {
                showToast(t('toast.invalidRange'), 'error');
                return false;
            }
        }
        return true;
    },

    getRotateOptions() {
        return {
            angle: parseInt(document.querySelector('input[name="rotateAngle"]:checked').value, 10),
            scope: document.querySelector('input[name="rotateScope"]:checked').value,
            range: document.getElementById('rotatePageRange')?.value.trim() || ''
        };
    },

    async process(files, options, onProgress) {
        onProgress(10);
        const data = await readFileAsArrayBuffer(files[0]);
        const pdfDoc = await PDFLib.PDFDocument.load(data, { ignoreEncryption: true });
        const pages = pdfDoc.getPages();
        const totalPages = pages.length;
        const angle = options.angle;

        let targetPages;
        if (options.scope === 'all') {
            targetPages = pages.map((_, i) => i);
        } else {
            targetPages = parsePageRange(options.range, totalPages).map(p => p - 1);
        }

        for (let i = 0; i < targetPages.length; i++) {
            onProgress(10 + Math.round((i / targetPages.length) * 80));
            const page = pages[targetPages[i]];
            const currentRotation = page.getRotation().angle;
            page.setRotation(PDFLib.degrees(currentRotation + angle));
        }

        onProgress(95);
        const pdfBytes = await pdfDoc.save();
        onProgress(100);

        const blob = new Blob([pdfBytes], { type: 'application/pdf' });
        return {
            blob,
            name: files[0].name.replace(/\.pdf$/i, '_rotated.pdf')
        };
    }
};

window.PDFRotate = PDFRotate;
