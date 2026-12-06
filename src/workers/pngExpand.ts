import { MAX_EXPAND_PIXELS } from './imageLimits';
import { flateImage, type PreparedImage } from './pdfImage';
import type { PngPlan } from './pngPlan';
import { openBitmap } from './rasterImage';

const TOO_LARGE = 'This image is too large to re-encode. Save it as a JPEG, or choose Compress.';

export async function expandPng(blob: Blob, plan: PngPlan): Promise<PreparedImage | null> {
    if (plan.bitDepth === 8 && plan.interlace === 0 && (plan.colorType === 4 || plan.colorType === 6)) {
        try {
            return await expandFiltered(blob, plan);
        } catch (error) {
            if (isTooLarge(error)) throw error;
        }
    }
    try {
        return await expandOnCanvas(blob);
    } catch (error) {
        if (isTooLarge(error)) throw error;
        return null;
    }
}

async function expandFiltered(blob: Blob, plan: PngPlan): Promise<PreparedImage> {
    assertPixelBudget(plan.width, plan.height, plan.colorType === 6 ? 4 : 2);
    const channels = plan.colorType === 6 ? 4 : 2;
    const inflated = await inflateIdat(blob, plan, expectedInflated(plan, channels));
    const samples = decodePngSamples(inflated, plan.width, plan.height, channels);
    return flateImage({
        width: plan.width,
        height: plan.height,
        color: samples.color,
        colorSpace: samples.colorSpace,
        alpha: samples.alpha,
    });
}

async function expandOnCanvas(blob: Blob): Promise<PreparedImage> {
    const bitmap = await openBitmap(blob);
    try {
        assertPixelBudget(bitmap.width, bitmap.height, 4);
        const pixels = await bitmapPixels(bitmap);
        const split = splitOpaque(pixels.data, bitmap.width * bitmap.height);
        return flateImage({
            width: bitmap.width,
            height: bitmap.height,
            color: split.rgb,
            colorSpace: 'DeviceRGB',
            alpha: split.alpha,
        });
    } finally {
        bitmap.close();
    }
}

function assertPixelBudget(width: number, height: number, channels: number): void {
    const pixels = width * height;
    if (width < 1 || height < 1 || !Number.isSafeInteger(pixels) || pixels > MAX_EXPAND_PIXELS) {
        throw new Error(TOO_LARGE);
    }
    if (pixels * channels > 200_000_000) throw new Error(TOO_LARGE);
}

function expectedInflated(plan: PngPlan, channels: number): number {
    return plan.height * (plan.width * channels + 1);
}

async function inflateIdat(blob: Blob, plan: PngPlan, maxBytes: number): Promise<Uint8Array> {
    if (typeof DecompressionStream !== 'function') throw new Error('This browser cannot read this PNG');
    const compressed = new Blob(plan.ranges.map((range) => blob.slice(range.start, range.end)));
    const stream = compressed.stream().pipeThrough(new DecompressionStream('deflate'));
    return readLimited(stream, maxBytes);
}

async function readLimited(stream: ReadableStream<Uint8Array>, maxBytes: number): Promise<Uint8Array> {
    const reader = stream.getReader();
    const chunks: Uint8Array[] = [];
    let total = 0;
    for (;;) {
        const step = await reader.read();
        if (step.done) break;
        total += step.value.byteLength;
        if (total > maxBytes) {
            await reader.cancel();
            throw new Error(TOO_LARGE);
        }
        chunks.push(step.value);
    }
    return concatChunks(chunks, total);
}

function concatChunks(chunks: Uint8Array[], total: number): Uint8Array {
    const out = new Uint8Array(total);
    let offset = 0;
    for (const chunk of chunks) {
        out.set(chunk, offset);
        offset += chunk.byteLength;
    }
    return out;
}

async function bitmapPixels(bitmap: ImageBitmap): Promise<ImageData> {
    const canvas = new OffscreenCanvas(bitmap.width, bitmap.height);
    const context = canvas.getContext('2d', { alpha: true });
    if (!context) throw new Error('Canvas is not available in this browser');
    context.drawImage(bitmap, 0, 0);
    return context.getImageData(0, 0, bitmap.width, bitmap.height);
}

export function splitOpaque(pixels: Uint8ClampedArray, count: number): { rgb: Uint8Array; alpha: Uint8Array | null } {
    const rgb = new Uint8Array(count * 3);
    const alpha = new Uint8Array(count);
    let opaque = true;
    for (let index = 0; index < count; index += 1) {
        const offset = index * 4;
        rgb[index * 3] = pixels[offset] ?? 0;
        rgb[index * 3 + 1] = pixels[offset + 1] ?? 0;
        rgb[index * 3 + 2] = pixels[offset + 2] ?? 0;
        const value = pixels[offset + 3] ?? 255;
        alpha[index] = value;
        if (value !== 255) opaque = false;
    }
    return { rgb, alpha: opaque ? null : alpha };
}

export interface DecodedPng {
    color: Uint8Array;
    alpha: Uint8Array | null;
    colorSpace: 'DeviceGray' | 'DeviceRGB';
}

export function decodePngSamples(input: Uint8Array, width: number, height: number, channels: number): DecodedPng {
    const rowSamples = width * channels;
    if (input.length !== height * (rowSamples + 1)) throw new Error('Could not read this PNG');
    const colorChannels = channels === 4 ? 3 : channels === 2 ? 1 : channels;
    const color = new Uint8Array(width * height * colorChannels);
    const alpha = channels === 4 || channels === 2 ? new Uint8Array(width * height) : null;
    let prior = new Uint8Array(rowSamples);
    let current = new Uint8Array(rowSamples);
    let opaque = true;
    for (let y = 0; y < height; y += 1) {
        const src = y * (rowSamples + 1);
        reconRow({ filter: input[src] ?? 0, src: input, srcOffset: src + 1, prior, current, bpp: channels });
        if (!scatterRow({ current, color, alpha, y, width, channels })) opaque = false;
        const swap = prior;
        prior = current;
        current = swap;
    }
    return { color, alpha: opaque ? null : alpha, colorSpace: colorChannels === 1 ? 'DeviceGray' : 'DeviceRGB' };
}

interface PngRow {
    filter: number;
    src: Uint8Array;
    srcOffset: number;
    prior: Uint8Array;
    current: Uint8Array;
    bpp: number;
}

function reconRow(row: PngRow): void {
    for (let index = 0; index < row.current.length; index += 1) {
        row.current[index] = reconByte(row, index);
    }
}

function reconByte(row: PngRow, index: number): number {
    const left = index >= row.bpp ? row.current[index - row.bpp] ?? 0 : 0;
    const up = row.prior[index] ?? 0;
    const upLeft = index >= row.bpp ? row.prior[index - row.bpp] ?? 0 : 0;
    const value = row.src[row.srcOffset + index] ?? 0;
    if (row.filter === 0) return value;
    if (row.filter === 1) return (value + left) & 255;
    if (row.filter === 2) return (value + up) & 255;
    if (row.filter === 3) return (value + Math.floor((left + up) / 2)) & 255;
    if (row.filter === 4) return (value + paeth(left, up, upLeft)) & 255;
    throw new Error('Could not read this PNG');
}

function paeth(left: number, up: number, upLeft: number): number {
    const estimate = left + up - upLeft;
    const diffLeft = Math.abs(estimate - left);
    const diffUp = Math.abs(estimate - up);
    const diffUpLeft = Math.abs(estimate - upLeft);
    if (diffLeft <= diffUp && diffLeft <= diffUpLeft) return left;
    return diffUp <= diffUpLeft ? up : upLeft;
}

interface Scatter {
    current: Uint8Array;
    color: Uint8Array;
    alpha: Uint8Array | null;
    y: number;
    width: number;
    channels: number;
}

function scatterRow(row: Scatter): boolean {
    if (row.channels === 4) return scatterRgba(row);
    if (row.channels === 2) return scatterGrayAlpha(row);
    row.color.set(row.current, row.y * row.current.length);
    return true;
}

function scatterRgba(row: Scatter): boolean {
    let opaque = true;
    for (let x = 0; x < row.width; x += 1) {
        const at = x * 4;
        const colorAt = (row.y * row.width + x) * 3;
        row.color[colorAt] = row.current[at] ?? 0;
        row.color[colorAt + 1] = row.current[at + 1] ?? 0;
        row.color[colorAt + 2] = row.current[at + 2] ?? 0;
        const value = row.current[at + 3] ?? 255;
        if (row.alpha) row.alpha[row.y * row.width + x] = value;
        if (value !== 255) opaque = false;
    }
    return opaque;
}

function scatterGrayAlpha(row: Scatter): boolean {
    let opaque = true;
    for (let x = 0; x < row.width; x += 1) {
        row.color[row.y * row.width + x] = row.current[x * 2] ?? 0;
        const value = row.current[x * 2 + 1] ?? 255;
        if (row.alpha) row.alpha[row.y * row.width + x] = value;
        if (value !== 255) opaque = false;
    }
    return opaque;
}

function isTooLarge(error: unknown): boolean {
    return error instanceof Error && error.message === TOO_LARGE;
}
