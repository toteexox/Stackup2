let generator;
const asset = name => new URL(name, import.meta.url).href;

function loadScript(name) {
    return new Promise((resolve, reject) => {
        const script = document.createElement('script');
        script.src = asset(name);
        script.onload = resolve;
        script.onerror = () => {
            script.remove();
            reject(new Error('Could not load PDF generator'));
        };
        document.head.append(script);
    });
}

function getGenerator() {
    generator ||= Promise.all([
        (async () => {
            if (!globalThis.jspdf?.jsPDF) await loadScript('jspdf.umd.min.js');
            if (!globalThis.jspdf.jsPDF.API.autoTable && !globalThis.jspdfAutoTable?.autoTable) {
                await loadScript('jspdf.plugin.autotable.min.js');
            }
        })(),
        fetch(asset('StackUpPDF-Regular.ttf')).then(response => {
            if (!response.ok) throw new Error('Could not load PDF font');
            return response.arrayBuffer();
        })
    ]).then(([, buffer]) => {
        const bytes = new Uint8Array(buffer);
        let font = '';
        for (let offset = 0; offset < bytes.length; offset += 8192) {
            font += String.fromCharCode(...bytes.subarray(offset, offset + 8192));
        }
        return { jsPDF: globalThis.jspdf.jsPDF, font };
    }).catch(error => {
        generator = undefined;
        throw error;
    });
    return generator;
}

export async function createSentencePdf(cards, title) {
    const { jsPDF, font } = await getGenerator();
    const pdf = new jsPDF({ format: 'a4', unit: 'mm', compress: true, putOnlyUsedFonts: true });
    const fontName = 'StackUpPDF';
    pdf.addFileToVFS('StackUpPDF-Regular.ttf', font);
    pdf.addFont('StackUpPDF-Regular.ttf', fontName, 'normal');
    pdf.setFont(fontName);
    pdf.setProperties({ title });
    const width = pdf.internal.pageSize.getWidth();
    const height = pdf.internal.pageSize.getHeight();
    const margin = 16;
    pdf.setFontSize(16);
    pdf.setTextColor(28, 50, 80);
    const heading = pdf.splitTextToSize(title, width - margin * 2);
    pdf.text(heading, margin, 20);
    const table = {
        startY: 23 + heading.length * 6,
        margin: { top: 16, right: margin, bottom: 17, left: margin },
        theme: 'grid',
        rowPageBreak: 'avoid',
        head: [['No', '영어 / 발음기호', '한글 뜻 / 메모']],
        body: cards.map((card, index) => [
            String(index + 1),
            [card.eng, card.ipa, card.source && ('[출처: ' + card.source + ']')].filter(Boolean).join('\n'),
            [card.kor, card.memo && ('[메모] ' + card.memo)].filter(Boolean).join('\n')
        ]),
        styles: {
            font: fontName, fontStyle: 'normal', fontSize: 10.5, cellPadding: 2.4,
            textColor: [32, 44, 62], lineColor: [193, 207, 225], lineWidth: 0.2,
            valign: 'top', overflow: 'linebreak'
        },
        headStyles: { fontStyle: 'normal', fillColor: [233, 241, 251], textColor: [28, 50, 80] },
        columnStyles: { 0: { cellWidth: 13, halign: 'center' } },
        didDrawPage: ({ pageNumber }) => {
            pdf.setFont(fontName);
            pdf.setFontSize(9);
            pdf.setTextColor(91, 108, 130);
            pdf.text(String(pageNumber), width / 2, height - 8, { align: 'center' });
        }
    };
    if (pdf.autoTable) pdf.autoTable(table);
    else (globalThis.jspdfAutoTable?.autoTable || globalThis.autoTable)(pdf, table);
    return pdf.output('blob');
}

export async function renderSentencePdf(file, container, signal, onPageError) {
    const pdfjs = await import('./pdf.min.mjs');
    const data = new Uint8Array(await file.arrayBuffer());
    if (signal.aborted) return;
    pdfjs.GlobalWorkerOptions.workerSrc = asset('pdf.worker.min.mjs');
    const task = pdfjs.getDocument({ data, isEvalSupported: false });
    let observer;
    signal.addEventListener('abort', () => {
        observer?.disconnect();
        void task.destroy().catch(() => {});
    }, { once: true });
    const pdf = await task.promise;
    if (signal.aborted) return;

    const pages = Array.from({ length: pdf.numPages }, (_, index) => {
        const canvas = document.createElement('canvas');
        canvas.className = 'sentence-pdf-sheet';
        canvas.setAttribute('role', 'img');
        canvas.setAttribute('aria-label', `${index + 1} / ${pdf.numPages} 페이지`);
        return canvas;
    });
    container.replaceChildren(...pages);

    async function draw(canvas, pageNumber) {
        if (signal.aborted) return;
        const page = await pdf.getPage(pageNumber);
        if (signal.aborted) return;
        const base = page.getViewport({ scale: 1 });
        const scale = canvas.clientWidth * Math.min(window.devicePixelRatio || 1, 2) / base.width;
        const viewport = page.getViewport({ scale });
        canvas.width = Math.ceil(viewport.width);
        canvas.height = Math.ceil(viewport.height);
        await page.render({ canvasContext: canvas.getContext('2d'), viewport }).promise;
        canvas.dataset.rendered = 'true';
    }

    if ('IntersectionObserver' in window) {
        observer = new IntersectionObserver(entries => {
            for (const entry of entries) {
                if (!entry.isIntersecting) continue;
                observer.unobserve(entry.target);
                void draw(entry.target, pages.indexOf(entry.target) + 1).catch(() => {
                    if (!signal.aborted) onPageError();
                });
            }
        }, { root: container, rootMargin: '200px 0px' });
        pages.forEach(canvas => observer.observe(canvas));
    } else {
        for (const [index, canvas] of pages.entries()) {
            await draw(canvas, index + 1);
        }
    }
    return pdf.numPages;
}
