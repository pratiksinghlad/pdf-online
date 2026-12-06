import PreviewWorker from './imagePreview.worker?worker';

let worker: Worker | null = null;
let sequence = 0;
const pending = new Map<number, (blob: Blob | null) => void>();

export function requestPreview(file: Blob, width: number, height: number): Promise<Blob | null> {
    const current = ensureWorker();
    if (!current) return Promise.resolve(null);
    const id = sequence + 1;
    sequence = id;
    return new Promise((resolve) => {
        pending.set(id, resolve);
        current.postMessage({ id, blob: file, width, height });
    });
}

export function stopPreviewWorker(): void {
    worker?.terminate();
    worker = null;
    for (const resolve of pending.values()) resolve(null);
    pending.clear();
}

function ensureWorker(): Worker | null {
    if (worker) return worker;
    try {
        worker = new PreviewWorker();
    } catch {
        return null;
    }
    worker.onmessage = (event: MessageEvent) => {
        const id = readId(event.data);
        if (id === null) return;
        const resolve = pending.get(id);
        pending.delete(id);
        resolve?.(readBlob(event.data));
    };
    worker.onerror = () => {
        stopPreviewWorker();
    };
    return worker;
}

function readId(data: unknown): number | null {
    if (!data || typeof data !== 'object') return null;
    const id = (data as { id?: unknown }).id;
    return typeof id === 'number' ? id : null;
}

function readBlob(data: unknown): Blob | null {
    if (!data || typeof data !== 'object') return null;
    const blob = (data as { blob?: unknown }).blob;
    return blob instanceof Blob ? blob : null;
}
