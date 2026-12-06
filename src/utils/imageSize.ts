/**
 * Header reads avoid decoding multi-megabyte photos just to learn their size.
 * EXIF orientation is applied here so the page matches what the photo looks like.
 */

const HEADER_BYTES = 2 * 1024 * 1024;
const THUMB_EDGE = 160;
const EXIF_ORIENTATION = 0x0112;

export interface PixelSize {
    width: number;
    height: number;
}

export interface JpegInfo extends PixelSize {
    orientation: number;
}

export function isJpeg(bytes: Uint8Array): boolean {
    return bytes.length > 2 && bytes[0] === 0xff && bytes[1] === 0xd8;
}

export function isPng(bytes: Uint8Array): boolean {
    return bytes.length > 8
        && bytes[0] === 0x89
        && bytes[1] === 0x50
        && bytes[2] === 0x4e
        && bytes[3] === 0x47;
}

export function displaySize(width: number, height: number, orientation: number): PixelSize {
    if (orientation >= 5 && orientation <= 8) return { width: height, height: width };
    return { width, height };
}

export function readJpegInfo(bytes: Uint8Array): JpegInfo | null {
    if (!isJpeg(bytes)) return null;
    let offset = 2;
    let orientation = 1;
    while (offset + 3 < bytes.length) {
        if (bytes[offset] !== 0xff) return null;
        const marker = bytes[offset + 1] ?? 0;
        if (marker === 0xff) {
            offset += 1;
            continue;
        }
        if (isStandaloneMarker(marker)) {
            if (marker === 0xd9) return null;
            offset += 2;
            continue;
        }
        const segmentLength = readUint16(bytes, offset + 2);
        if (segmentLength < 2 || offset + 2 + segmentLength > bytes.length) return null;
        if (marker === 0xe1) {
            orientation = readExifOrientation(bytes, offset + 4, segmentLength - 2) ?? orientation;
        }
        if (isStartOfFrame(marker)) {
            const height = readUint16(bytes, offset + 5);
            const width = readUint16(bytes, offset + 7);
            if (width > 0 && height > 0) return { width, height, orientation };
        }
        offset += 2 + segmentLength;
    }
    return null;
}

export function readPngSize(bytes: Uint8Array): PixelSize | null {
    if (!isPng(bytes) || bytes.length < 24) return null;
    const view = new DataView(bytes.buffer, bytes.byteOffset + 16, 8);
    const width = view.getUint32(0);
    const height = view.getUint32(4);
    if (width === 0 || height === 0) return null;
    return { width, height };
}

export function readWebpSize(bytes: Uint8Array): PixelSize | null {
    if (bytes.length < 30 || readFourCc(bytes, 0) !== 'RIFF' || readFourCc(bytes, 8) !== 'WEBP') return null;
    const format = readFourCc(bytes, 12);
    if (format === 'VP8X') return readVp8xSize(bytes);
    if (format === 'VP8 ') return readVp8Size(bytes);
    if (format === 'VP8L') return readVp8lSize(bytes);
    return null;
}

export async function readImageSize(file: Blob): Promise<PixelSize | null> {
    const head = new Uint8Array(await file.slice(0, HEADER_BYTES).arrayBuffer());
    const jpeg = readJpegInfo(head);
    if (jpeg) return displaySize(jpeg.width, jpeg.height, jpeg.orientation);
    return readPngSize(head) ?? readWebpSize(head);
}

/** Small preview so the file list does not decode every photo at full resolution. */
export async function makeThumbnailUrl(file: Blob): Promise<string | null> {
    try {
        const bitmap = await createImageBitmap(file, {
            resizeWidth: THUMB_EDGE,
            resizeQuality: 'low',
            imageOrientation: 'from-image',
        });
        const canvas = new OffscreenCanvas(bitmap.width, bitmap.height);
        const context = canvas.getContext('2d', { alpha: false });
        if (!context) {
            bitmap.close();
            return null;
        }
        context.fillStyle = '#ffffff';
        context.fillRect(0, 0, bitmap.width, bitmap.height);
        context.drawImage(bitmap, 0, 0);
        bitmap.close();
        const blob = await canvas.convertToBlob({ type: 'image/jpeg', quality: 0.7 });
        return URL.createObjectURL(blob);
    } catch {
        return null;
    }
}

function isStandaloneMarker(marker: number): boolean {
    return marker === 0xd8 || marker === 0xd9 || marker === 0x01 || (marker >= 0xd0 && marker <= 0xd7);
}

function isStartOfFrame(marker: number): boolean {
    return marker >= 0xc0 && marker <= 0xcf && marker !== 0xc4 && marker !== 0xc8 && marker !== 0xcc;
}

function readUint16(bytes: Uint8Array, offset: number): number {
    return ((bytes[offset] ?? 0) << 8) | (bytes[offset + 1] ?? 0);
}

function readFourCc(bytes: Uint8Array, offset: number): string {
    return String.fromCharCode(
        bytes[offset] ?? 0,
        bytes[offset + 1] ?? 0,
        bytes[offset + 2] ?? 0,
        bytes[offset + 3] ?? 0,
    );
}

function readExifOrientation(bytes: Uint8Array, start: number, length: number): number | null {
    try {
        if (length < 16 || !isExifHeader(bytes, start)) return null;
        return orientationFromTiff(bytes, start + 6, length - 6);
    } catch {
        return null;
    }
}

function isExifHeader(bytes: Uint8Array, start: number): boolean {
    return bytes[start] === 0x45
        && bytes[start + 1] === 0x78
        && bytes[start + 2] === 0x69
        && bytes[start + 3] === 0x66
        && bytes[start + 4] === 0
        && bytes[start + 5] === 0;
}

function orientationFromTiff(bytes: Uint8Array, start: number, length: number): number | null {
    const view = new DataView(bytes.buffer, bytes.byteOffset + start, length);
    const little = view.getUint16(0) === 0x4949;
    if (!little && view.getUint16(0) !== 0x4d4d) return null;
    if (view.getUint16(2, little) !== 42) return null;
    const ifd = view.getUint32(4, little);
    const count = view.getUint16(ifd, little);
    for (let index = 0; index < count; index += 1) {
        const entry = ifd + 2 + index * 12;
        if (view.getUint16(entry, little) !== EXIF_ORIENTATION) continue;
        const value = view.getUint16(entry + 8, little);
        return value >= 1 && value <= 8 ? value : 1;
    }
    return null;
}

function readVp8xSize(bytes: Uint8Array): PixelSize | null {
    const width = 1 + ((bytes[24] ?? 0) | ((bytes[25] ?? 0) << 8) | ((bytes[26] ?? 0) << 16));
    const height = 1 + ((bytes[27] ?? 0) | ((bytes[28] ?? 0) << 8) | ((bytes[29] ?? 0) << 16));
    if (width <= 1 || height <= 1) return null;
    return { width, height };
}

function readVp8Size(bytes: Uint8Array): PixelSize | null {
    const width = (readUint16Le(bytes, 26)) & 0x3fff;
    const height = (readUint16Le(bytes, 28)) & 0x3fff;
    if (width === 0 || height === 0) return null;
    return { width, height };
}

function readVp8lSize(bytes: Uint8Array): PixelSize | null {
    if (bytes[20] !== 0x2f) return null;
    const bits = (bytes[21] ?? 0)
        | ((bytes[22] ?? 0) << 8)
        | ((bytes[23] ?? 0) << 16)
        | ((bytes[24] ?? 0) << 24);
    return { width: (bits & 0x3fff) + 1, height: ((bits >> 14) & 0x3fff) + 1 };
}

function readUint16Le(bytes: Uint8Array, offset: number): number {
    return (bytes[offset] ?? 0) | ((bytes[offset + 1] ?? 0) << 8);
}
