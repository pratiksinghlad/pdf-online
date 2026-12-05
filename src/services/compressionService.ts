/**
 * Canvas compression renders two pages at a time so JPEG encoding overlaps
 * the next raster pass. Preset scale and JPEG quality are unchanged.
 * Ghostscript is used when public/gs is available; otherwise the worker only
 * assembles JPEG pages that were rendered here.
 */
import type { CompressionLevel, CompressWorkerResponse } from '../types/compress';
import { generateId } from '../utils';
import { loadPdfjs } from '../utils/pdfjs';
import { getCanvasFallbackConfig } from './compressionConfig';

export interface CompressResult {
    success: true;
    data: ArrayBuffer;
    originalSize: number;
    compressedSize: number;
    engine: 'ghostscript' | 'canvas-fallback';
}

export interface CompressError {
    success: false;
    error: string;
}

export type CompressOutcome = CompressResult | CompressError;

export type CompressionProgressCallback = (progress: number, message: string) => void;

const RENDER_CONCURRENCY = 2;
const MAX_CANVAS_EDGE = 8192;

interface RenderedPage {
    jpeg: ArrayBuffer;
    width: number;
    height: number;
}

interface CanvasConfig {
    scale: number;
    quality: number;
}

interface PdfViewport {
    width: number;
    height: number;
}

interface PdfPage {
    getViewport(params: { scale: number }): PdfViewport;
    render(params: {
        canvasContext: CanvasRenderingContext2D;
        viewport: PdfViewport;
        canvas: HTMLCanvasElement;
    }): { promise: Promise<void> };
    cleanup(): void;
}

interface PdfDocument {
    numPages: number;
    getPage(pageNum: number): Promise<PdfPage>;
    cleanup(): Promise<void> | void;
}

interface PendingJob {
    resolve: (value: CompressOutcome) => void;
    onProgress?: CompressionProgressCallback;
    level?: CompressionLevel;
    customDpi?: number;
    removeMetadata?: boolean;
}

interface RenderRequest {
    id: string;
    buffer: ArrayBuffer;
    level: CompressionLevel;
    removeMetadata: boolean;
    customDpi?: number;
    onProgress?: CompressionProgressCallback;
}

interface CompressRequest {
    removeMetadata?: boolean;
    customDpi?: number;
    onProgress?: CompressionProgressCallback;
}

function fitScale(width: number, height: number, scale: number): number {
    const longest = Math.max(width, height) * scale;
    if (longest <= MAX_CANVAS_EDGE) return scale;
    return MAX_CANVAS_EDGE / Math.max(width, height);
}

async function canvasToJpeg(canvas: HTMLCanvasElement, quality: number): Promise<ArrayBuffer> {
    const blob = await new Promise<Blob | null>((resolve) => {
        canvas.toBlob((value) => resolve(value), 'image/jpeg', quality);
    });
    if (!blob) throw new Error('Could not encode the page as JPEG');
    return blob.arrayBuffer();
}

async function encodePage(pdf: PdfDocument, pageNum: number, config: CanvasConfig): Promise<RenderedPage> {
    const page = await pdf.getPage(pageNum);
    const original = page.getViewport({ scale: 1 });
    const viewport = page.getViewport({
        scale: fitScale(original.width, original.height, config.scale),
    });
    const canvas = document.createElement('canvas');
    canvas.width = Math.floor(viewport.width);
    canvas.height = Math.floor(viewport.height);
    const context = canvas.getContext('2d', { alpha: false });
    if (!context) throw new Error('Canvas rendering is not available in this browser');
    context.fillStyle = '#ffffff';
    context.fillRect(0, 0, canvas.width, canvas.height);
    await page.render({ canvasContext: context, viewport, canvas }).promise;
    const jpeg = await canvasToJpeg(canvas, config.quality);
    canvas.width = 0;
    canvas.height = 0;
    page.cleanup();
    return { jpeg, width: original.width, height: original.height };
}

async function renderAllPages(
    buffer: ArrayBuffer,
    config: CanvasConfig,
    onProgress?: CompressionProgressCallback,
): Promise<RenderedPage[]> {
    const pdfjs = await loadPdfjs();
    const pdf = (await pdfjs.getDocument({
        data: buffer.slice(0),
        disableAutoFetch: true,
        disableStream: true,
    }).promise) as unknown as PdfDocument;
    const total = pdf.numPages;
    const pages: RenderedPage[] = new Array(total);
    let next = 1;
    let done = 0;

    const run = async (): Promise<void> => {
        while (next <= total) {
            const pageNum = next;
            next += 1;
            pages[pageNum - 1] = await encodePage(pdf, pageNum, config);
            done += 1;
            onProgress?.(5 + Math.round((done / total) * 80), `Rendering page ${done}/${total}...`);
        }
    };

    try {
        const workers = Math.min(RENDER_CONCURRENCY, Math.max(total, 1));
        await Promise.all(Array.from({ length: workers }, () => run()));
    } finally {
        await pdf.cleanup();
    }
    return pages;
}

export class CompressionService {
    private worker: Worker | null = null;
    private isReady = false;
    private engine: 'ghostscript' | 'canvas-fallback' = 'canvas-fallback';
    private pendingCallbacks = new Map<string, PendingJob>();

    async initialize(): Promise<{ engine: 'ghostscript' | 'canvas-fallback' }> {
        if (this.isReady && this.worker) return { engine: this.engine };

        return new Promise((resolve, reject) => {
            try {
                this.worker = new Worker(new URL('../workers/compressWorker.ts', import.meta.url), {
                    type: 'module',
                });
                this.worker.onmessage = (event: MessageEvent<CompressWorkerResponse>) => {
                    this.handleMessage(event.data);
                };
                this.worker.onerror = (error) => {
                    console.error('[CompressionService] Worker error', error);
                };

                const initId = generateId();
                const onInitResponse = (event: MessageEvent<CompressWorkerResponse>) => {
                    const data = event.data;
                    if (data.type !== 'init-result' || data.id !== initId) return;
                    this.worker?.removeEventListener('message', onInitResponse);
                    this.isReady = data.payload.ready;
                    this.engine = data.payload.engine;
                    resolve({ engine: this.engine });
                };

                this.worker.addEventListener('message', onInitResponse);
                this.worker.postMessage({ type: 'init', id: initId });
                setTimeout(() => {
                    if (this.isReady) return;
                    this.worker?.removeEventListener('message', onInitResponse);
                    this.isReady = true;
                    this.engine = 'canvas-fallback';
                    resolve({ engine: this.engine });
                }, 10000);
            } catch (error) {
                reject(error instanceof Error ? error : new Error('Failed to start compression'));
            }
        });
    }

    async compressFile(
        buffer: ArrayBuffer,
        level: CompressionLevel,
        request: CompressRequest = {},
    ): Promise<CompressOutcome> {
        if (!this.worker || !this.isReady) await this.initialize();

        const removeMetadata = request.removeMetadata ?? true;
        return new Promise((resolve) => {
            const id = generateId();
            this.pendingCallbacks.set(id, {
                resolve,
                onProgress: request.onProgress,
                level,
                removeMetadata,
                customDpi: request.customDpi,
            });
            this.armTimeout(id);

            if (this.engine !== 'ghostscript') {
                void this.renderAndSend({
                    id,
                    buffer,
                    level,
                    removeMetadata,
                    customDpi: request.customDpi,
                    onProgress: request.onProgress,
                });
                return;
            }

            const bufferCopy = buffer.slice(0);
            this.worker?.postMessage(
                {
                    type: 'compress',
                    id,
                    payload: { buffer: bufferCopy, profile: level, removeMetadata, customDpi: request.customDpi },
                },
                [bufferCopy],
            );
        });
    }

    private armTimeout(id: string): void {
        setTimeout(() => {
            const pending = this.pendingCallbacks.get(id);
            if (!pending) return;
            this.pendingCallbacks.delete(id);
            pending.resolve({ success: false, error: 'Compression timed out.' });
        }, 300000);
    }

    private handleMessage(data: CompressWorkerResponse): void {
        const pending = this.pendingCallbacks.get(data.id);
        if (!pending) return;

        if (data.type === 'progress') {
            pending.onProgress?.(data.payload.progress, data.payload.message);
            return;
        }
        if (data.type === 'result') {
            this.pendingCallbacks.delete(data.id);
            pending.resolve({
                success: true,
                data: data.payload.data,
                originalSize: data.payload.originalSize,
                compressedSize: data.payload.compressedSize,
                engine: data.payload.engine,
            });
            return;
        }
        if (data.type === 'error') {
            this.pendingCallbacks.delete(data.id);
            pending.resolve({ success: false, error: data.payload.error });
            return;
        }
        if (data.type === 'needs-render') {
            void this.renderAndSend({
                id: data.id,
                buffer: data.payload.buffer,
                level: pending.level ?? 'basic',
                removeMetadata: pending.removeMetadata ?? true,
                customDpi: pending.customDpi,
                onProgress: pending.onProgress,
            });
        }
    }

    private async renderAndSend(request: RenderRequest): Promise<void> {
        try {
            const config = getCanvasFallbackConfig(request.level, request.customDpi);
            request.onProgress?.(5, 'Loading PDF pages...');
            const pages = await renderAllPages(request.buffer, config, (progress, message) => {
                if (!this.pendingCallbacks.has(request.id)) return;
                request.onProgress?.(progress, message);
            });
            if (!this.pendingCallbacks.has(request.id) || !this.worker) return;

            request.onProgress?.(88, 'Assembling compressed PDF...');
            const jpegPages = pages.map((page) => page.jpeg);
            this.worker.postMessage(
                {
                    type: 'compress-assembled',
                    id: request.id,
                    payload: {
                        jpegPages,
                        pageDimensions: pages.map((page) => ({ width: page.width, height: page.height })),
                        removeMetadata: request.removeMetadata,
                        originalSize: request.buffer.byteLength,
                    },
                },
                jpegPages,
            );
        } catch (err) {
            const pending = this.pendingCallbacks.get(request.id);
            if (!pending) return;
            this.pendingCallbacks.delete(request.id);
            console.error('[CompressionService] render failed', err);
            pending.resolve({
                success: false,
                error: err instanceof Error ? err.message : 'Failed to render PDF pages',
            });
        }
    }

    cancel(): void {
        this.pendingCallbacks.forEach(({ resolve }) => {
            resolve({ success: false, error: 'Compression cancelled' });
        });
        this.pendingCallbacks.clear();
    }

    destroy(): void {
        this.cancel();
        this.worker?.terminate();
        this.worker = null;
        this.isReady = false;
    }

    getEngine(): 'ghostscript' | 'canvas-fallback' {
        return this.engine;
    }
}

let instance: CompressionService | null = null;

export function getCompressionService(): CompressionService {
    if (!instance) instance = new CompressionService();
    return instance;
}
