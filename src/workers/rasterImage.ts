import {
    displaySize,
    isJpeg,
    readImageHeader,
    readJpegInfo,
    readPngSize,
    readWebpSize,
} from '../utils/imageSize';

export async function rasterizeBlob(source: Blob, maxEdge: number | null, quality: number): Promise<Blob> {
    const bitmap = await decodeScaled(source, maxEdge);
    try {
        return await bitmapToJpeg(bitmap, quality);
    } finally {
        bitmap.close();
    }
}

export function openBitmap(source: Blob): Promise<ImageBitmap> {
    return createImageBitmap(source, {
        imageOrientation: 'from-image',
        premultiplyAlpha: 'none',
        colorSpaceConversion: 'none',
    });
}

async function decodeScaled(source: Blob, maxEdge: number | null): Promise<ImageBitmap> {
    const hinted = maxEdge ? await resizeHint(source, maxEdge) : null;
    if (hinted) return createImageBitmap(source, hinted);
    const bitmap = await createImageBitmap(source, { imageOrientation: 'from-image' });
    if (!maxEdge) return bitmap;
    const options = resizeOptions(bitmap.width, bitmap.height, maxEdge);
    if (!options) return bitmap;
    bitmap.close();
    return createImageBitmap(source, options);
}

async function resizeHint(source: Blob, maxEdge: number): Promise<ImageBitmapOptions | null> {
    const head = await readImageHeader(source, 2 * 1024 * 1024);
    const known = knownDisplaySize(head);
    if (!known) return null;
    return resizeOptions(known.width, known.height, maxEdge);
}

function knownDisplaySize(bytes: Uint8Array): { width: number; height: number } | null {
    if (isJpeg(bytes)) {
        const jpeg = readJpegInfo(bytes);
        return jpeg ? displaySize(jpeg.width, jpeg.height, jpeg.orientation) : null;
    }
    return readPngSize(bytes) ?? readWebpSize(bytes);
}

function resizeOptions(width: number, height: number, maxEdge: number): ImageBitmapOptions | null {
    const longest = Math.max(width, height);
    if (longest <= maxEdge || width < 1 || height < 1) return null;
    const scale = maxEdge / longest;
    return {
        resizeWidth: Math.max(1, Math.round(width * scale)),
        resizeHeight: Math.max(1, Math.round(height * scale)),
        resizeQuality: 'medium',
        imageOrientation: 'from-image',
    };
}

async function bitmapToJpeg(bitmap: ImageBitmap, quality: number): Promise<Blob> {
    const canvas = new OffscreenCanvas(bitmap.width, bitmap.height);
    const context = canvas.getContext('2d', { alpha: false });
    if (!context) throw new Error('Canvas is not available in this browser');
    context.fillStyle = '#ffffff';
    context.fillRect(0, 0, bitmap.width, bitmap.height);
    context.drawImage(bitmap, 0, 0);
    return canvas.convertToBlob({ type: 'image/jpeg', quality });
}
