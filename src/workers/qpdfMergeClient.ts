import { generateId } from '../utils';
import QpdfWorker from './qpdf.worker?worker';

const MERGE_TIMEOUT_MS = 180_000;

/** Lossless page copy in WASM. The PDF content streams are not re-encoded. */
export function mergeWithQpdf(files: Blob[]): Promise<ArrayBuffer> {
    if (files.length === 0) return Promise.reject(new Error('No files to merge'));
    const worker = new QpdfWorker();
    const id = generateId();
    return new Promise((resolve, reject) => {
        const timer = window.setTimeout(() => {
            worker.terminate();
            reject(new Error('Merge took too long. Try fewer files.'));
        }, MERGE_TIMEOUT_MS);
        worker.onmessage = (event: MessageEvent<QpdfReply>) => {
            if (event.data.id !== id) return;
            window.clearTimeout(timer);
            worker.terminate();
            const result = event.data.result;
            if (result?.success && result.data) resolve(result.data);
            else reject(new Error(result?.error || 'Could not merge these PDFs'));
        };
        worker.onerror = () => {
            window.clearTimeout(timer);
            worker.terminate();
            reject(new Error('Could not merge these PDFs'));
        };
        worker.postMessage({ id, type: 'merge', payload: { blobs: files } });
    });
}

interface QpdfReply {
    id?: string;
    result?: { success?: boolean; data?: ArrayBuffer; error?: string };
}
