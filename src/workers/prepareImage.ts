import { isJpeg, isPng, readImageHeader, readJpegInfo } from '../utils/imageSize';
import { COMPRESS_MAX_EDGE, COMPRESS_QUALITY, FALLBACK_QUALITY } from './imageLimits';
import type { ImagePdfLayout } from './imageLayout';
import { expandPng } from './pngExpand';
import { readPngPlan, type PngPlan } from './pngPlan';
import { jpegImage, jpegImageFromBlob, type PreparedImage } from './pdfImage';
import { rasterizeBlob } from './rasterImage';

const PASSTHROUGH_DEPTHS = new Set([1, 2, 4, 8, 16]);

/**
 * Original JPEG and plain PNG are copied into the PDF.
 * Pixels are decoded only for formats that PDF cannot store directly.
 */
export async function prepareImage(blob: Blob, mode: ImagePdfLayout['mode']): Promise<PreparedImage> {
    if (blob.size === 0) throw new Error('Image is empty');
    if (mode === 'compressed') return jpegImageFromBlob(await rasterizeBlob(blob, COMPRESS_MAX_EDGE, COMPRESS_QUALITY));
    const embedded = await embedOriginal(blob);
    if (embedded) return embedded;
    return jpegImageFromBlob(await rasterizeBlob(blob, null, FALLBACK_QUALITY));
}

async function embedOriginal(blob: Blob): Promise<PreparedImage | null> {
    const head = await readProbe(blob);
    if (isJpeg(head)) return jpegFromHead(blob, head);
    if (!isPng(head)) return null;
    const plan = await readPngPlan(blob);
    if (!plan || plan.ranges.length === 0) return null;
    return directPng(blob, plan) ?? expandPng(blob, plan);
}

async function readProbe(blob: Blob): Promise<Uint8Array> {
    const first = await readImageHeader(blob, 256 * 1024);
    if (!isJpeg(first) || readJpegInfo(first)) return first;
    return readImageHeader(blob, Math.min(blob.size, 8 * 1024 * 1024));
}

function jpegFromHead(blob: Blob, head: Uint8Array): PreparedImage | null {
    const info = readJpegInfo(head);
    return info ? jpegImage(blob, info) : null;
}

function directPng(blob: Blob, plan: PngPlan): PreparedImage | null {
    if (!canPassthrough(plan)) return null;
    const colors = plan.colorType === 2 ? 3 : 1;
    const stream = new Blob(plan.ranges.map((range) => blob.slice(range.start, range.end)));
    return {
        storedWidth: plan.width,
        storedHeight: plan.height,
        orientation: 1,
        stream,
        colorSpace: colors === 1 ? 'DeviceGray' : 'DeviceRGB',
        bits: plan.bitDepth,
        filter: 'FlateDecode',
        decodeParms: `/Predictor 15 /Colors ${colors} /BitsPerComponent ${plan.bitDepth} /Columns ${plan.width}`,
        decode: null,
        smask: null,
    };
}

function canPassthrough(plan: PngPlan): boolean {
    if (plan.interlace !== 0 || plan.hasTransparency) return false;
    if (plan.colorType !== 0 && plan.colorType !== 2) return false;
    return PASSTHROUGH_DEPTHS.has(plan.bitDepth) && plan.width > 0 && plan.height > 0;
}
