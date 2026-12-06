interface PreviewRequest {
    id: number;
    blob: Blob;
    width: number;
    height: number;
}

const workerScope = self as unknown as {
    onmessage: ((event: MessageEvent) => void) | null;
    postMessage(message: unknown): void;
};

let queue: Promise<void> = Promise.resolve();

workerScope.onmessage = (event: MessageEvent) => {
    queue = queue.then(() => renderPreview(event.data)).catch(() => undefined);
};

async function renderPreview(data: unknown): Promise<void> {
    const request = readRequest(data);
    if (!request) return;
    try {
        const blob = await buildThumb(request);
        workerScope.postMessage({ id: request.id, blob });
    } catch {
        workerScope.postMessage({ id: request.id, blob: null });
    }
}

async function buildThumb(request: PreviewRequest): Promise<Blob> {
    const bitmap = await createImageBitmap(request.blob, previewOptions(request.width, request.height));
    try {
        const canvas = new OffscreenCanvas(bitmap.width, bitmap.height);
        const context = canvas.getContext('2d', { alpha: false });
        if (!context) throw new Error('Canvas is not available');
        context.fillStyle = '#ffffff';
        context.fillRect(0, 0, bitmap.width, bitmap.height);
        context.drawImage(bitmap, 0, 0);
        return await canvas.convertToBlob({ type: 'image/jpeg', quality: 0.7 });
    } finally {
        bitmap.close();
    }
}

function previewOptions(width: number, height: number): ImageBitmapOptions {
    const shared = { resizeQuality: 'low' as const, imageOrientation: 'from-image' as const };
    if (width > 0 && height > 0) return { ...shared, resizeWidth: width, resizeHeight: height };
    return { ...shared, resizeWidth: 160 };
}

function readRequest(data: unknown): PreviewRequest | null {
    if (!data || typeof data !== 'object') return null;
    const record = data as Record<string, unknown>;
    if (typeof record.id !== 'number' || !(record.blob instanceof Blob)) return null;
    const width = typeof record.width === 'number' ? record.width : 0;
    const height = typeof record.height === 'number' ? record.height : 0;
    return { id: record.id, blob: record.blob, width, height };
}
