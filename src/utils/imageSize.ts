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
    components: number;
    bits: number;
}

export function isJpeg(bytes: Uint8Array): boolean {
    return bytes.length > 2 && bytes[0] === 0xff && bytes[1] === 0xd8;
}

export function isPng(bytes: Uint8Array): boolean {
    return bytes.length >= 8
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
        const step = nextSegment(bytes, offset);
        if (!step || step.marker === 0xd9) return null;
        if (step.marker === 0xe1) orientation = readExifOrientation(bytes, step.start, step.length) ?? orientation;
        if (isStartOfFrame(step.marker)) return frameInfo(bytes, step, orientation);
        offset = step.next;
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

const QUICK_HEADER = 256 * 1024;
const JPEG_HEADER_LIMIT = 8 * 1024 * 1024;
const PREVIEW_BITMAP_LIMIT = 16 * 1024 * 1024;
const THUMB_BYTE_LIMIT = 512 * 1024;
const EXIF_THUMB_OFFSET = 0x0201;
const EXIF_THUMB_LENGTH = 0x0202;
const PROBE_SIZES = [QUICK_HEADER, HEADER_BYTES, JPEG_HEADER_LIMIT] as const;

export interface ImageListFacts {
    width: number;
    height: number;
    thumbBytes: Uint8Array | null;
    scaledPreview: boolean;
}

export async function readImageHeader(file: Blob, maxBytes: number): Promise<Uint8Array> {
    const size = Math.min(Math.max(0, file.size), maxBytes);
    if (size === 0) return new Uint8Array();
    return new Uint8Array(await file.slice(0, size).arrayBuffer());
}

/** Dimensions from the file header. Huge files are not decoded just to show a row. */
export async function readImageListFacts(file: Blob): Promise<ImageListFacts> {
    for (const size of PROBE_SIZES) {
        const head = await readImageHeader(file, size);
        const done = head.length >= file.size || size === JPEG_HEADER_LIMIT;
        const facts = describeHeader(file, head, done);
        if (facts) return facts;
    }
    return emptyFacts(file);
}

export function thumbEdgeSize(width: number, height: number): PixelSize {
    const longest = Math.max(width, height, 1);
    if (longest <= THUMB_EDGE) return { width: Math.max(1, width), height: Math.max(1, height) };
    const scale = THUMB_EDGE / longest;
    return {
        width: Math.max(1, Math.round(width * scale)),
        height: Math.max(1, Math.round(height * scale)),
    };
}

export function readJpegThumbnail(bytes: Uint8Array): Uint8Array | null {
    if (!isJpeg(bytes)) return null;
    let offset = 2;
    while (offset + 3 < bytes.length) {
        const step = nextSegment(bytes, offset);
        if (!step || step.marker === 0xd9 || isStartOfFrame(step.marker)) return null;
        if (step.marker === 0xe1) {
            const thumb = thumbnailFromExif(bytes, step.start, step.length);
            if (thumb) return thumb;
        }
        offset = step.next;
    }
    return null;
}

interface JpegStep {
    next: number;
    marker: number;
    start: number;
    length: number;
}

function nextSegment(bytes: Uint8Array, offset: number): JpegStep | null {
    if (bytes[offset] !== 0xff) return null;
    let cursor = offset;
    let marker = bytes[cursor + 1] ?? 0;
    while (marker === 0xff && cursor + 3 < bytes.length) {
        cursor += 1;
        marker = bytes[cursor + 1] ?? 0;
    }
    if (isStandaloneMarker(marker)) return { next: cursor + 2, marker, start: cursor, length: 0 };
    const segmentLength = readUint16(bytes, cursor + 2);
    if (segmentLength < 2 || cursor + 2 + segmentLength > bytes.length) return null;
    return { next: cursor + 2 + segmentLength, marker, start: cursor + 4, length: segmentLength - 2 };
}

function frameInfo(bytes: Uint8Array, step: JpegStep, orientation: number): JpegInfo | null {
    if (step.length < 6) return null;
    const width = readUint16(bytes, step.start + 3);
    const height = readUint16(bytes, step.start + 1);
    if (width < 1 || height < 1) return null;
    return {
        width,
        height,
        orientation,
        bits: bytes[step.start] ?? 0,
        components: bytes[step.start + 5] ?? 0,
    };
}

function describeHeader(file: Blob, head: Uint8Array, done: boolean): ImageListFacts | null {
    if (isJpeg(head)) return describeJpeg(file, head, done);
    if (isPng(head)) return describeSized(file, readPngSize(head), done);
    if (isWebpFile(head)) return describeSized(file, readWebpSize(head), done);
    return rasterFacts(file, null);
}

function describeJpeg(file: Blob, head: Uint8Array, done: boolean): ImageListFacts | null {
    const info = readJpegInfo(head);
    if (!info && !done && head.length < file.size) return null;
    if (!info) return emptyFacts(file);
    const visual = displaySize(info.width, info.height, info.orientation);
    return {
        width: visual.width,
        height: visual.height,
        thumbBytes: readJpegThumbnail(head),
        scaledPreview: file.size <= PREVIEW_BITMAP_LIMIT,
    };
}

function describeSized(file: Blob, size: PixelSize | null, done: boolean): ImageListFacts | null {
    if (!size && !done) return null;
    return rasterFacts(file, size);
}

function rasterFacts(file: Blob, size: PixelSize | null): ImageListFacts {
    return {
        width: size?.width ?? 0,
        height: size?.height ?? 0,
        thumbBytes: null,
        scaledPreview: file.size <= PREVIEW_BITMAP_LIMIT,
    };
}

function emptyFacts(file: Blob): ImageListFacts {
    return rasterFacts(file, null);
}

function isWebpFile(bytes: Uint8Array): boolean {
    return bytes.length >= 12 && readFourCc(bytes, 0) === 'RIFF' && readFourCc(bytes, 8) === 'WEBP';
}

function thumbnailFromExif(bytes: Uint8Array, start: number, length: number): Uint8Array | null {
    try {
        if (length < 16 || !isExifHeader(bytes, start)) return null;
        return sliceThumbnail(bytes, start + 6, length - 6);
    } catch {
        return null;
    }
}

function sliceThumbnail(bytes: Uint8Array, tiff: number, length: number): Uint8Array | null {
    const view = new DataView(bytes.buffer, bytes.byteOffset + tiff, length);
    const little = view.getUint16(0) === 0x4949;
    if (!little && view.getUint16(0) !== 0x4d4d) return null;
    if (view.getUint16(2, little) !== 42) return null;
    const ifd0 = view.getUint32(4, little);
    const next = ifdLink(view, little, ifd0);
    const tags = (next === null ? null : readThumbTags(view, little, next)) ?? readThumbTags(view, little, ifd0);
    if (!tags) return null;
    return copyThumb(bytes, tiff, tags.offset, tags.length);
}

function ifdLink(view: DataView, little: boolean, ifd: number): number | null {
    if (ifd < 0 || ifd + 2 > view.byteLength) return null;
    const count = view.getUint16(ifd, little);
    if (count > 200) return null;
    const nextAt = ifd + 2 + count * 12;
    if (nextAt + 4 > view.byteLength) return null;
    const next = view.getUint32(nextAt, little);
    return next > 0 ? next : null;
}

function readThumbTags(view: DataView, little: boolean, ifd: number): { offset: number; length: number } | null {
    if (ifd < 0 || ifd + 2 > view.byteLength) return null;
    const count = view.getUint16(ifd, little);
    if (count > 200) return null;
    let offset = 0;
    let length = 0;
    for (let index = 0; index < count; index += 1) {
        const entry = ifd + 2 + index * 12;
        if (entry + 12 > view.byteLength) return null;
        const tag = view.getUint16(entry, little);
        const value = view.getUint32(entry + 8, little);
        if (tag === EXIF_THUMB_OFFSET) offset = value;
        if (tag === EXIF_THUMB_LENGTH) length = value;
    }
    if (offset === 0 || length < 4 || length > THUMB_BYTE_LIMIT) return null;
    return { offset, length };
}

function copyThumb(bytes: Uint8Array, tiff: number, offset: number, length: number): Uint8Array | null {
    const start = tiff + offset;
    if (start < 0 || start + length > bytes.length) return null;
    if (bytes[start] !== 0xff || bytes[start + 1] !== 0xd8) return null;
    return bytes.slice(start, start + length);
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
