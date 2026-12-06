import type { ImageFileInfo } from '../types/image';
import { generateId } from '../utils';
import { imageBlob, isHeicFile } from '../utils/imageFiles';
import { yieldToMain } from '../utils/yieldToMain';
import type { ImagePdfLayout } from './imageLayout';

const CONVERT_TIMEOUT_MS = 180_000;

export interface ImagePdfJob {
    worker: Worker;
    files: ImageFileInfo[];
    mode: ImagePdfLayout['mode'];
    pageSize: ImagePdfLayout['pageSize'];
    orientation: ImagePdfLayout['orientation'];
    marginMm: number;
    onProgress: (progress: number, message: string) => void;
    failRef: { current: ((error: Error) => void) | null };
}

interface Waiter {
    kind: 'ack' | 'done';
    resolve: (blob: Blob | null) => void;
    reject: (error: Error) => void;
}

export function runImagePdfJob(input: ImagePdfJob): Promise<Blob> {
    const id = generateId();
    return new Promise((resolve, reject) => {
        const listener = new JobPort(input, id, resolve, reject);
        input.failRef.current = (error: Error) => listener.fail(error);
        void runPages(input, id, listener).then(
            (blob) => listener.succeed(blob),
            (error: unknown) => listener.fail(error instanceof Error ? error : new Error('Could not build the PDF')),
        );
    });
}

async function runPages(input: ImagePdfJob, id: string, listener: JobListener): Promise<Blob> {
    await listener.send(startPayload(input, id), 'ack');
    for (let index = 0; index < input.files.length; index += 1) {
        await yieldToMain();
        const file = input.files[index];
        if (!file) throw new Error(`Image ${index + 1} is missing`);
        if (isHeicFile(file.file)) {
            input.onProgress(fileProgress(index, input.files.length), `Converting photo ${index + 1} of ${input.files.length}…`);
            await yieldToMain();
        }
        await listener.send({ type: 'page', id, blob: await imageBlob(file.file) }, 'ack');
    }
    input.onProgress(96, 'Writing PDF…');
    const blob = await listener.send({ type: 'finish', id }, 'done');
    if (!blob) throw new Error('Could not build the PDF');
    return blob;
}

function startPayload(input: ImagePdfJob, id: string): object {
    return {
        type: 'start',
        id,
        total: input.files.length,
        mode: input.mode,
        pageSize: input.pageSize,
        orientation: input.orientation,
        marginMm: input.marginMm,
    };
}

function fileProgress(index: number, total: number): number {
    if (total < 1) return 8;
    return 8 + Math.round((index / total) * 84);
}

interface JobListener {
    send(payload: object, kind: 'ack' | 'done'): Promise<Blob | null>;
    succeed(blob: Blob): void;
    fail(error: Error): void;
}

class JobPort implements JobListener {
    private settled = false;
    private pending: Waiter | null = null;
    private readonly input: ImagePdfJob;
    private readonly id: string;
    private readonly resolveJob: (blob: Blob) => void;
    private readonly rejectJob: (error: Error) => void;
    private readonly timeoutId: number;
    private readonly onMessage: (event: MessageEvent) => void;

    constructor(
        input: ImagePdfJob,
        id: string,
        resolveJob: (blob: Blob) => void,
        rejectJob: (error: Error) => void,
    ) {
        this.input = input;
        this.id = id;
        this.resolveJob = resolveJob;
        this.rejectJob = rejectJob;
        this.timeoutId = window.setTimeout(() => {
            this.fail(new Error('Conversion took too long. Try Compress, or fewer images.'));
        }, CONVERT_TIMEOUT_MS);
        this.onMessage = (event: MessageEvent) => this.receive(event.data);
        input.worker.addEventListener('message', this.onMessage);
    }

    send(payload: object, kind: 'ack' | 'done'): Promise<Blob | null> {
        return new Promise((resolveSend, rejectSend) => {
            this.pending = { kind, resolve: resolveSend, reject: rejectSend };
            this.input.worker.postMessage(payload);
        });
    }

    succeed(blob: Blob): void {
        if (this.settled) return;
        this.settled = true;
        this.cleanup();
        this.resolveJob(blob);
    }

    fail(error: Error): void {
        if (this.settled) return;
        this.settled = true;
        const waiter = this.pending;
        this.pending = null;
        this.cleanup();
        waiter?.reject(error);
        this.rejectJob(error);
    }

    private receive(data: unknown): void {
        const message = readReply(data, this.id);
        if (!message || this.settled) return;
        if (message.type === 'progress') {
            this.input.onProgress(message.progress, message.message);
            return;
        }
        if (message.type === 'error') {
            this.fail(new Error(message.message));
            return;
        }
        this.settleWaiter(message);
    }

    private settleWaiter(message: Reply): void {
        if (!this.pending) return;
        if (message.type === 'ack' && this.pending.kind === 'ack') {
            const waiter = this.pending;
            this.pending = null;
            waiter.resolve(null);
            return;
        }
        if (message.type === 'done' && this.pending.kind === 'done' && message.blob) {
            const waiter = this.pending;
            this.pending = null;
            waiter.resolve(message.blob);
        }
    }

    private cleanup(): void {
        window.clearTimeout(this.timeoutId);
        this.input.worker.removeEventListener('message', this.onMessage);
    }
}

interface Reply {
    type: string;
    progress: number;
    message: string;
    blob: Blob | null;
}

function readReply(data: unknown, id: string): Reply | null {
    if (!data || typeof data !== 'object') return null;
    const record = data as Record<string, unknown>;
    if (record.id !== id || typeof record.type !== 'string') return null;
    const progress = typeof record.progress === 'number' ? record.progress : 0;
    const message = typeof record.message === 'string' ? record.message : 'Could not build the PDF';
    const blob = record.blob instanceof Blob ? record.blob : null;
    return { type: record.type, progress, message, blob };
}
