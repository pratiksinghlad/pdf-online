import workerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';

type PdfjsModule = typeof import('pdfjs-dist');

let loading: Promise<PdfjsModule> | null = null;

/** Load pdf.js once and point it at the bundled worker (no CDN round trip). */
export function loadPdfjs(): Promise<PdfjsModule> {
    if (loading) return loading;
    loading = import('pdfjs-dist').then((pdfjs) => {
        pdfjs.GlobalWorkerOptions.workerSrc = workerUrl;
        return pdfjs;
    });
    return loading;
}
