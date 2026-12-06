import { PDFDocument, degrees, type PDFImage } from 'pdf-lib';
import { isJpeg, isPng, readJpegInfo } from '../utils/imageSize';
import { COMPRESS_MAX_EDGE, COMPRESS_QUALITY, FALLBACK_QUALITY } from './imageLimits';
import { drawPlacement, type ImagePdfLayout } from './imageLayout';
import { rasterizeBlob } from './rasterImage';

export type { ImagePdfLayout } from './imageLayout';
export { nativeImageLayout } from './imageLayout';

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
    const placed = drawPlacement(embedded.image.width, embedded.image.height, embedded.orientation, layout);
    const page = pdf.addPage([placed.pageWidth, placed.pageHeight]);
    page.drawImage(embedded.image, {
        x: placed.x,
        y: placed.y,
        width: placed.width,
        height: placed.height,
        rotate: degrees(placed.rotate),
    });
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
    const jpegBlob = await rasterizeBlob(bytesBlob(bytes), maxEdge, quality);
    const jpeg = new Uint8Array(await jpegBlob.arrayBuffer());
    return { image: await pdf.embedJpg(jpeg), orientation: 1 };
}

function canRotateWithoutReencode(orientation: number): boolean {
    return orientation === 1 || orientation === 3 || orientation === 6 || orientation === 8;
}

function bytesBlob(bytes: Uint8Array): Blob {
    const copy = new ArrayBuffer(bytes.byteLength);
    new Uint8Array(copy).set(bytes);
    return new Blob([copy]);
}

function wholeBuffer(bytes: Uint8Array): Uint8Array {
    if (bytes.byteOffset === 0 && bytes.byteLength === bytes.buffer.byteLength) return bytes;
    return bytes.slice();
}
