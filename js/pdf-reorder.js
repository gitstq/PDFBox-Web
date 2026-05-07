/**
 * PDFBox Web - PDF Page Reorder Tool
 * Drag-and-drop page reordering
 */

const PDFReorder = {
    _pageOrder: [],
    _pageCount: 0,

    getOptionsHTML() {
        return `
            <div>
                <p class="text-sm text-gray-500 mb-3">Drag and drop pages to reorder them. Use the handles on the left to drag.</p>
                <div id="pageList" class="space-y-2 max-h-96 overflow-y-auto"></div>
            </div>
        `;
    },

    async initOptions(files) {
        if (!files || files.length === 0) return;
        
        const data = await readFileAsArrayBuffer(files[0]);
        const pdfDoc = await PDFLib.PDFDocument.load(data, { ignoreEncryption: true });
        this._pageCount = pdfDoc.getPageCount();
        this._pageOrder = Array.from({ length: this._pageCount }, (_, i) => i + 1);

        this._renderPageList();
        this._initDragAndDrop();
    },

    _renderPageList() {
        const container = document.getElementById('pageList');
        if (!container) return;

        container.innerHTML = this._pageOrder.map((pageNum, index) => `
            <div class="page-item flex items-center gap-3 p-3 bg-gray-50 rounded-lg border border-gray-200" 
                 draggable="true" data-index="${index}" data-page="${pageNum}">
                <div class="cursor-grab text-gray-400 hover:text-gray-600">
                    <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M7 2a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM13 2a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM7 8a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM13 8a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM7 14a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM13 14a2 2 0 1 0 0 4 2 2 0 0 0 0-4z"/>
                    </svg>
                </div>
                <div class="flex-1 flex items-center gap-3">
                    <span class="w-8 h-8 bg-primary-100 text-primary-700 rounded-lg flex items-center justify-center text-sm font-bold">${pageNum}</span>
                    <span class="text-sm text-gray-600">${t('page')} ${pageNum}</span>
                </div>
                <div class="flex gap-1">
                    <button onclick="PDFReorder._movePage(${index}, -1)" class="p-1 rounded hover:bg-gray-200 text-gray-400 hover:text-gray-600" title="Move up">
                        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 15l7-7 7 7"/></svg>
                    </button>
                    <button onclick="PDFReorder._movePage(${index}, 1)" class="p-1 rounded hover:bg-gray-200 text-gray-400 hover:text-gray-600" title="Move down">
                        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/></svg>
                    </button>
                </div>
            </div>
        `).join('');
    },

    _initDragAndDrop() {
        const container = document.getElementById('pageList');
        if (!container) return;

        let draggedIndex = null;

        container.addEventListener('dragstart', (e) => {
            const item = e.target.closest('.page-item');
            if (!item) return;
            draggedIndex = parseInt(item.dataset.index, 10);
            item.classList.add('dragging');
            e.dataTransfer.effectAllowed = 'move';
        });

        container.addEventListener('dragend', (e) => {
            const item = e.target.closest('.page-item');
            if (item) item.classList.remove('dragging');
            document.querySelectorAll('.page-item').forEach(el => el.classList.remove('drag-over'));
            draggedIndex = null;
        });

        container.addEventListener('dragover', (e) => {
            e.preventDefault();
            e.dataTransfer.dropEffect = 'move';
            const item = e.target.closest('.page-item');
            if (item) {
                document.querySelectorAll('.page-item').forEach(el => el.classList.remove('drag-over'));
                item.classList.add('drag-over');
            }
        });

        container.addEventListener('drop', (e) => {
            e.preventDefault();
            const item = e.target.closest('.page-item');
            if (!item || draggedIndex === null) return;

            const targetIndex = parseInt(item.dataset.index, 10);
            if (draggedIndex !== targetIndex) {
                const movedPage = this._pageOrder.splice(draggedIndex, 1)[0];
                this._pageOrder.splice(targetIndex, 0, movedPage);
                this._renderPageList();
                this._initDragAndDrop();
            }
        });
    },

    _movePage(index, direction) {
        const newIndex = index + direction;
        if (newIndex < 0 || newIndex >= this._pageOrder.length) return;
        const temp = this._pageOrder[index];
        this._pageOrder[index] = this._pageOrder[newIndex];
        this._pageOrder[newIndex] = temp;
        this._renderPageList();
        this._initDragAndDrop();
    },

    validateOptions() {
        return true;
    },

    getReorderOptions() {
        return {
            pageOrder: this._pageOrder
        };
    },

    async process(files, options, onProgress) {
        onProgress(10);
        const data = await readFileAsArrayBuffer(files[0]);
        const sourcePdf = await PDFLib.PDFDocument.load(data, { ignoreEncryption: true });
        const newPdf = await PDFLib.PDFDocument.create();
        const pageOrder = options.pageOrder;

        for (let i = 0; i < pageOrder.length; i++) {
            onProgress(10 + Math.round((i / pageOrder.length) * 80));
            const [page] = await newPdf.copyPages(sourcePdf, [pageOrder[i] - 1]);
            newPdf.addPage(page);
        }

        onProgress(95);
        const pdfBytes = await newPdf.save();
        onProgress(100);

        const blob = new Blob([pdfBytes], { type: 'application/pdf' });
        return {
            blob,
            name: files[0].name.replace(/\.pdf$/i, '_reordered.pdf')
        };
    }
};

window.PDFReorder = PDFReorder;
