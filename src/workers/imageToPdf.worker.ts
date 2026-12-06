import { PdfAssembler } from './pdfAssembler';
import { prepareImage } from './prepareImage';
import type { ImagePdfLayout } from './imageLayout';

interface Session {
    id: string;
    total: number;
    received: number;
    layout: ImagePdfLayout;
    assembler: PdfAssembler;
}

interface StartMessage {
    type: 'start';
    id: string;
    total: number;
    mode: ImagePdfLayout['mode'];
    pageSize: ImagePdfLayout['pageSize'];
    orientation: ImagePdfLayout['orientation'];
    marginMm: number;
}

interface PageMessage {
    type: 'page';
    id: string;
    blob: Blob;
}

interface FinishMessage {
    type: 'finish';
    id: string;
}

const workerScope = self as unknown as {
    onmessage: ((event: MessageEvent) => void) | null;
    postMessage(message: unknown): void;
};

let active: Session | null = null;
let queue: Promise<void> = Promise.resolve();

workerScope.onmessage = (event: MessageEvent) => {
    queue = queue.then(() => handleRequest(event.data)).catch(() => undefined);
};

async function handleRequest(data: unknown): Promise<void> {
    const message = readMessage(data);
    if (!message) {
        postError('', 'Invalid conversion request');
        return;
    }
    if (message.type === 'start') {
        startJob(message);
        return;
    }
    if (message.type === 'page') {
        await addPage(message);
        return;
    }
    finishJob(message.id);
}

function startJob(message: StartMessage): void {
    active = {
        id: message.id,
        total: message.total,
        received: 0,
        layout: {
            mode: message.mode,
            pageSize: message.pageSize,
            orientation: message.orientation,
            marginMm: message.marginMm,
        },
        assembler: new PdfAssembler(),
    };
    post({ id: message.id, type: 'ack' });
}

async function addPage(message: PageMessage): Promise<void> {
    const job = active;
    if (!job || job.id !== message.id) return;
    postProgress(job, false);
    try {
        const prepared = await prepareImage(message.blob, job.layout.mode);
        job.assembler.addPage(prepared, job.layout);
        job.received += 1;
        post({ id: job.id, type: 'ack' });
    } catch (error) {
        active = null;
        const reason = error instanceof Error ? error.message : 'Unknown error';
        postError(job.id, `Could not add image ${job.received + 1}: ${reason}`);
    }
}

function finishJob(id: string): void {
    const job = active;
    if (!job || job.id !== id) return;
    if (job.received !== job.total) {
        active = null;
        postError(id, 'Could not build the PDF');
        return;
    }
    postProgress(job, true);
    const blob = job.assembler.finish();
    active = null;
    post({ id, type: 'done', blob });
}

function postProgress(job: Session, writing: boolean): void {
    const progress = writing ? 96 : 8 + Math.round((job.received / job.total) * 84);
    const message = writing ? 'Writing PDF…' : `Adding image ${job.received + 1} of ${job.total}…`;
    post({ id: job.id, type: 'progress', progress, message });
}

function postError(id: string, message: string): void {
    post({ id, type: 'error', message });
}

function post(message: unknown): void {
    workerScope.postMessage(message);
}

function readMessage(data: unknown): StartMessage | PageMessage | FinishMessage | null {
    if (!data || typeof data !== 'object') return null;
    const record = data as Record<string, unknown>;
    if (typeof record.id !== 'string' || typeof record.type !== 'string') return null;
    if (record.type === 'finish') return { type: 'finish', id: record.id };
    if (record.type === 'page') return readPage(record);
    if (record.type === 'start') return readStart(record);
    return null;
}

function readPage(record: Record<string, unknown>): PageMessage | null {
    if (!(record.blob instanceof Blob) || typeof record.id !== 'string') return null;
    return { type: 'page', id: record.id, blob: record.blob };
}

function readStart(record: Record<string, unknown>): StartMessage | null {
    const id = record.id;
    const total = record.total;
    if (typeof id !== 'string' || typeof total !== 'number' || total < 1 || !Number.isFinite(total)) return null;
    return {
        type: 'start',
        id,
        total,
        mode: record.mode === 'compressed' ? 'compressed' : 'original',
        pageSize: readPageSize(record.pageSize),
        orientation: readOrientation(record.orientation),
        marginMm: readMargin(record.marginMm),
    };
}

function readPageSize(value: unknown): ImagePdfLayout['pageSize'] {
    if (value === 'Letter' || value === 'Original' || value === 'A4') return value;
    return 'A4';
}

function readOrientation(value: unknown): ImagePdfLayout['orientation'] {
    if (value === 'portrait' || value === 'landscape' || value === 'auto') return value;
    return 'auto';
}

function readMargin(value: unknown): number {
    if (typeof value !== 'number' || !Number.isFinite(value)) return 0;
    return value;
}
