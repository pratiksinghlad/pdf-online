import { PDFDocument } from 'pdf-lib';
import { addImagePage, type ImagePdfLayout } from './imagePdfCore';

interface WorkerFile {
    blob: Blob;
}

interface WorkerRequest {
    id: string;
    mode: ImagePdfLayout['mode'];
    pageSize: ImagePdfLayout['pageSize'];
    orientation: ImagePdfLayout['orientation'];
    marginMm: number;
    files: WorkerFile[];
}

const workerScope = self as unknown as {
    onmessage: ((event: MessageEvent) => void) | null;
    postMessage(message: unknown, transfer?: Transferable[]): void;
};

workerScope.onmessage = (event: MessageEvent) => {
    void handleRequest(event.data);
};

async function handleRequest(data: unknown): Promise<void> {
    const request = readRequest(data);
    if (!request) {
        workerScope.postMessage({ id: '', type: 'error', message: 'Invalid conversion request' });
        return;
    }
    try {
        const buffer = await buildPdf(request);
        workerScope.postMessage({ id: request.id, type: 'done', buffer }, [buffer]);
    } catch (error) {
        const message = error instanceof Error ? error.message : 'Could not build the PDF';
        workerScope.postMessage({ id: request.id, type: 'error', message });
    }
}

async function buildPdf(request: WorkerRequest): Promise<ArrayBuffer> {
    const pdf = await PDFDocument.create();
    const layout: ImagePdfLayout = {
        mode: request.mode,
        pageSize: request.pageSize,
        orientation: request.orientation,
        marginMm: request.marginMm,
    };
    for (let index = 0; index < request.files.length; index += 1) {
        const file = request.files[index];
        if (!file) throw new Error(`Image ${index + 1} is missing`);
        postProgress(request.id, index, request.files.length);
        const bytes = new Uint8Array(await file.blob.arrayBuffer());
        try {
            await addImagePage(pdf, bytes, layout);
        } catch (error) {
            const reason = error instanceof Error ? error.message : 'Unknown error';
            throw new Error(`Could not add image ${index + 1}: ${reason}`);
        }
    }
    postProgress(request.id, request.files.length, request.files.length);
    const saved = await pdf.save();
    return saved.buffer.slice(saved.byteOffset, saved.byteOffset + saved.byteLength) as ArrayBuffer;
}

function postProgress(id: string, done: number, total: number): void {
    const writing = done >= total;
    const progress = writing ? 92 : 8 + Math.round((done / total) * 80);
    const message = writing ? 'Writing PDF…' : `Adding image ${done + 1} of ${total}…`;
    workerScope.postMessage({ id, type: 'progress', progress, message });
}

function readRequest(data: unknown): WorkerRequest | null {
    if (!data || typeof data !== 'object') return null;
    const record = data as Record<string, unknown>;
    if (typeof record.id !== 'string' || !Array.isArray(record.files) || record.files.length === 0) return null;
    const mode = record.mode === 'compressed' ? 'compressed' : 'original';
    const pageSize = readPageSize(record.pageSize);
    const orientation = readOrientation(record.orientation);
    const marginMm = typeof record.marginMm === 'number' && Number.isFinite(record.marginMm) ? record.marginMm : 0;
    const files: WorkerFile[] = [];
    for (const item of record.files) {
        if (!item || typeof item !== 'object' || !('blob' in item)) return null;
        const blob = (item as { blob?: unknown }).blob;
        if (!(blob instanceof Blob)) return null;
        files.push({ blob });
    }
    return { id: record.id, mode, pageSize, orientation, marginMm, files };
}

function readPageSize(value: unknown): ImagePdfLayout['pageSize'] {
    if (value === 'Letter' || value === 'Original' || value === 'A4') return value;
    return 'A4';
}

function readOrientation(value: unknown): ImagePdfLayout['orientation'] {
    if (value === 'portrait' || value === 'landscape' || value === 'auto') return value;
    return 'auto';
}
