import { PDFDocument, degrees, type PDFImage, type PDFPage } from 'pdf-lib';
import {
    displaySize,
    isJpeg,
    isPng,
    readJpegInfo,
    readPngSize,
    readWebpSize,
    type PixelSize,
} from '../utils/imageSize';

export interface ImagePdfLayout {
    mode: 'original' | 'compressed';
    pageSize: 'A4' | 'Letter' | 'Original';
    orientation: 'auto' | 'portrait' | 'landscape';
    marginMm: number;
}

export const nativeImageLayout: ImagePdfLayout = {
    mode: 'original',
    pageSize: 'Original',
    orientation: 'auto',
    marginMm: 0,
};

const MM_TO_PT = 72 / 25.4;
const A4_MM = { width: 210, height: 297 };
const LETTER_MM = { width: 215.9, height: 279.4 };
const COMPRESS_MAX_EDGE = 1920;
const COMPRESS_QUALITY = 0.72;
const FALLBACK_QUALITY = 0.92;

interface Slot {
    x: number;
    y: number;
    width: number;
    height: number;
}

interface PlacedImage extends Slot {
    rotate: number;
}

interface EmbeddedImage {
    image: PDFImage;
    orientation: number;
}

/**
 * Phone JPEGs are stored sideways and only look upright because of EXIF.
 * Rotating the draw keeps the original bytes, so we do not decode the photo.
 */
export async function addImagePage(pdf: PDFDocument, bytes: Uint8Array, layout: ImagePdfLayout): Promise<void> {
    const embedded = await embedForMode(pdf, bytes, layout.mode);
    const visual = displaySize(embedded.image.width, embedded.image.height, embedded.orientation);
    if (visual.width < 1 || visual.height < 1) throw new Error('Image has no pixels');
    const pageSize = pageDimensions(visual.width, visual.height, layout);
    const margin = marginPt(pageSize.width, pageSize.height, layout.marginMm);
    const frame = fitInside(
        visual.width,
        visual.height,
        pageSize.width - margin * 2,
        pageSize.height - margin * 2,
    );
    const page = pdf.addPage([pageSize.width, pageSize.height]);
    drawOnPage(page, embedded.image, shiftSlot(frame, margin), embedded.orientation);
}

export async function buildImagesPdf(sources: Uint8Array[], layout: ImagePdfLayout): Promise<Uint8Array> {
    if (sources.length === 0) throw new Error('No images to convert');
    const pdf = await PDFDocument.create();
    for (const [index, bytes] of sources.entries()) {
        await addChecked(pdf, bytes, layout, index);
    }
    return pdf.save();
}

async function addChecked(pdf: PDFDocument, bytes: Uint8Array, layout: ImagePdfLayout, index: number): Promise<void> {
    if (bytes.byteLength === 0) throw new Error(`Image ${index + 1} is empty`);
    try {
        await addImagePage(pdf, bytes, layout);
    } catch (error) {
        const reason = error instanceof Error ? error.message : 'Unknown error';
        throw new Error(`Could not add image ${index + 1}: ${reason}`);
    }
}

async function embedForMode(pdf: PDFDocument, bytes: Uint8Array, mode: ImagePdfLayout['mode']): Promise<EmbeddedImage> {
    if (mode === 'compressed') return embedRaster(pdf, bytes, COMPRESS_MAX_EDGE, COMPRESS_QUALITY);
    return embedOriginal(pdf, bytes);
}

async function embedOriginal(pdf: PDFDocument, bytes: Uint8Array): Promise<EmbeddedImage> {
    if (isJpeg(bytes)) return embedJpegOrRaster(pdf, bytes);
    if (isPng(bytes)) return embedPngOrRaster(pdf, bytes);
    return embedRaster(pdf, bytes, null, FALLBACK_QUALITY);
}

async function embedJpegOrRaster(pdf: PDFDocument, bytes: Uint8Array): Promise<EmbeddedImage> {
    const orientation = readJpegInfo(bytes)?.orientation ?? 1;
    if (!canRotateWithoutReencode(orientation)) return embedRaster(pdf, bytes, null, FALLBACK_QUALITY);
    try {
        return { image: await pdf.embedJpg(wholeBuffer(bytes)), orientation };
    } catch {
        return embedRaster(pdf, bytes, null, FALLBACK_QUALITY);
    }
}

async function embedPngOrRaster(pdf: PDFDocument, bytes: Uint8Array): Promise<EmbeddedImage> {
    try {
        return { image: await pdf.embedPng(wholeBuffer(bytes)), orientation: 1 };
    } catch {
        return embedRaster(pdf, bytes, null, FALLBACK_QUALITY);
    }
}

async function embedRaster(
    pdf: PDFDocument,
    bytes: Uint8Array,
    maxEdge: number | null,
    quality: number,
): Promise<EmbeddedImage> {
    const jpeg = await rasterToJpeg(bytes, maxEdge, quality);
    return { image: await pdf.embedJpg(jpeg), orientation: 1 };
}

function canRotateWithoutReencode(orientation: number): boolean {
    return orientation === 1 || orientation === 3 || orientation === 6 || orientation === 8;
}

async function rasterToJpeg(bytes: Uint8Array, maxEdge: number | null, quality: number): Promise<Uint8Array> {
    const bitmap = await decodeBitmap(bytes, maxEdge);
    try {
        const canvas = new OffscreenCanvas(bitmap.width, bitmap.height);
        const context = canvas.getContext('2d', { alpha: false });
        if (!context) throw new Error('Canvas is not available in this browser');
        context.fillStyle = '#ffffff';
        context.fillRect(0, 0, bitmap.width, bitmap.height);
        context.drawImage(bitmap, 0, 0);
        const blob = await canvas.convertToBlob({ type: 'image/jpeg', quality });
        return new Uint8Array(await blob.arrayBuffer());
    } finally {
        bitmap.close();
    }
}

async function decodeBitmap(bytes: Uint8Array, maxEdge: number | null): Promise<ImageBitmap> {
    const blob = new Blob([copyBytes(bytes)]);
    const known = knownDisplaySize(bytes);
    if (known && maxEdge) {
        const hint = resizeOptions(known.width, known.height, maxEdge);
        if (hint) return createImageBitmap(blob, hint);
    }
    const bitmap = await createImageBitmap(blob, { imageOrientation: 'from-image' });
    if (!maxEdge) return bitmap;
    const hint = resizeOptions(bitmap.width, bitmap.height, maxEdge);
    if (!hint) return bitmap;
    bitmap.close();
    return createImageBitmap(blob, hint);
}

function knownDisplaySize(bytes: Uint8Array): PixelSize | null {
    const jpeg = readJpegInfo(bytes);
    if (jpeg) return displaySize(jpeg.width, jpeg.height, jpeg.orientation);
    return readPngSize(bytes) ?? readWebpSize(bytes);
}

function resizeOptions(width: number, height: number, maxEdge: number): ImageBitmapOptions | null {
    const longest = Math.max(width, height);
    if (longest <= maxEdge) return null;
    const edge = width >= height ? { resizeWidth: maxEdge } : { resizeHeight: maxEdge };
    return { ...edge, resizeQuality: 'medium', imageOrientation: 'from-image' };
}

function wholeBuffer(bytes: Uint8Array): Uint8Array {
    if (bytes.byteOffset === 0 && bytes.byteLength === bytes.buffer.byteLength) return bytes;
    return bytes.slice();
}

function copyBytes(bytes: Uint8Array): ArrayBuffer {
    const copy = new ArrayBuffer(bytes.byteLength);
    new Uint8Array(copy).set(bytes);
    return copy;
}

function pageDimensions(width: number, height: number, layout: ImagePdfLayout): PixelSize {
    if (layout.pageSize === 'Original') return { width, height };
    const base = layout.pageSize === 'Letter' ? LETTER_MM : A4_MM;
    const landscape = layout.orientation === 'landscape' || (layout.orientation === 'auto' && width > height);
    return {
        width: (landscape ? base.height : base.width) * MM_TO_PT,
        height: (landscape ? base.width : base.height) * MM_TO_PT,
    };
}

function marginPt(pageWidth: number, pageHeight: number, marginMm: number): number {
    const margin = Math.max(0, marginMm) * MM_TO_PT;
    if (margin * 2 + 1 >= pageWidth || margin * 2 + 1 >= pageHeight) return 0;
    return margin;
}

function fitInside(imageWidth: number, imageHeight: number, areaWidth: number, areaHeight: number): Slot {
    const scale = Math.min(areaWidth / imageWidth, areaHeight / imageHeight);
    const width = imageWidth * scale;
    const height = imageHeight * scale;
    return { x: (areaWidth - width) / 2, y: (areaHeight - height) / 2, width, height };
}

function shiftSlot(slot: Slot, margin: number): Slot {
    return { x: slot.x + margin, y: slot.y + margin, width: slot.width, height: slot.height };
}

function drawOnPage(page: PDFPage, image: PDFImage, slot: Slot, orientation: number): void {
    const placed = placeImage(orientation, slot);
    page.drawImage(image, {
        x: placed.x,
        y: placed.y,
        width: placed.width,
        height: placed.height,
        rotate: degrees(placed.rotate),
    });
}

function placeImage(orientation: number, slot: Slot): PlacedImage {
    if (orientation === 6) {
        return { x: slot.x, y: slot.y + slot.height, width: slot.height, height: slot.width, rotate: -90 };
    }
    if (orientation === 8) {
        return { x: slot.x + slot.width, y: slot.y, width: slot.height, height: slot.width, rotate: 90 };
    }
    if (orientation === 3) {
        return { x: slot.x + slot.width, y: slot.y + slot.height, width: slot.width, height: slot.height, rotate: 180 };
    }
    return { x: slot.x, y: slot.y, width: slot.width, height: slot.height, rotate: 0 };
}
