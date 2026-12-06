import type { PDFDocumentProxy } from 'pdfjs-dist';
import { loadPdfjs } from './pdfjs';

export interface PdfPreview {
    pageCount: number;
    thumbnailUrl: string | null;
}

const THUMB_HEIGHT = 96;

/** One short-lived read of the file. The PDF bytes are not kept afterward. */
export async function readPdfPreview(file: Blob): Promise<PdfPreview> {
    const url = URL.createObjectURL(file);
    try {
        const pdfjs = await loadPdfjs();
        const task = pdfjs.getDocument({ url, disableAutoFetch: true });
        const doc = await task.promise;
        try {
            const thumbnailUrl = await renderFirstPage(doc).catch(() => null);
            return { pageCount: doc.numPages, thumbnailUrl };
        } finally {
            await doc.cleanup();
            await task.destroy();
        }
    } finally {
        URL.revokeObjectURL(url);
    }
}

async function renderFirstPage(doc: PDFDocumentProxy): Promise<string | null> {
    if (doc.numPages < 1) return null;
    const page = await doc.getPage(1);
    try {
        const base = page.getViewport({ scale: 1 });
        const viewport = page.getViewport({ scale: THUMB_HEIGHT / base.height });
        const canvas = document.createElement('canvas');
        canvas.width = Math.max(1, Math.floor(viewport.width));
        canvas.height = Math.max(1, Math.floor(viewport.height));
        const context = canvas.getContext('2d');
        if (!context) return null;
        await page.render({ canvasContext: context, viewport, canvas }).promise;
        return canvas.toDataURL('image/jpeg', 0.7);
    } finally {
        page.cleanup();
    }
}
