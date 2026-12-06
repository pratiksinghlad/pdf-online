import { readJpegInfo, type JpegInfo } from '../utils/imageSize';

export type PdfColorSpace = 'DeviceGray' | 'DeviceRGB' | 'DeviceCMYK';
export type PdfImageFilter = 'DCTDecode' | 'FlateDecode';

export interface PreparedImage {
    storedWidth: number;
    storedHeight: number;
    orientation: number;
    stream: Blob;
    colorSpace: PdfColorSpace;
    bits: number;
    filter: PdfImageFilter;
    decodeParms: string | null;
    decode: string | null;
    smask: Blob | null;
}

const ROTATABLE = new Set([1, 3, 6, 8]);

/** JPEG bytes are wrapped as-is. Decoding would cost the memory we are trying to avoid. */
export function jpegImage(blob: Blob, info: JpegInfo): PreparedImage | null {
    const colorSpace = colorSpaceFor(info.components);
    if (!colorSpace || !ROTATABLE.has(info.orientation) || (info.bits !== 8 && info.bits !== 12)) return null;
    return {
        storedWidth: info.width,
        storedHeight: info.height,
        orientation: info.orientation,
        stream: blob,
        colorSpace,
        bits: info.bits,
        filter: 'DCTDecode',
        decodeParms: null,
        decode: colorSpace === 'DeviceCMYK' ? '1 0 1 0 1 0 1 0' : null,
        smask: null,
    };
}

export async function jpegImageFromBlob(blob: Blob): Promise<PreparedImage> {
    const head = new Uint8Array(await blob.slice(0, Math.min(blob.size, 512 * 1024)).arrayBuffer());
    const info = readJpegInfo(head);
    const image = info ? jpegImage(blob, info) : null;
    if (!image) throw new Error('Could not read the converted image');
    return image;
}

interface FlateInput {
    width: number;
    height: number;
    color: Uint8Array;
    colorSpace: PdfColorSpace;
    alpha: Uint8Array | null;
}

export async function flateImage(input: FlateInput): Promise<PreparedImage> {
    const stream = await deflateBytes(input.color);
    const smask = input.alpha ? await deflateBytes(input.alpha) : null;
    return {
        storedWidth: input.width,
        storedHeight: input.height,
        orientation: 1,
        stream,
        colorSpace: input.colorSpace,
        bits: 8,
        filter: 'FlateDecode',
        decodeParms: null,
        decode: null,
        smask,
    };
}

function colorSpaceFor(components: number): PdfColorSpace | null {
    if (components === 1) return 'DeviceGray';
    if (components === 3) return 'DeviceRGB';
    if (components === 4) return 'DeviceCMYK';
    return null;
}

async function deflateBytes(bytes: Uint8Array): Promise<Blob> {
    if (typeof CompressionStream !== 'function') throw new Error('This browser cannot compress image data');
    const stream = bytesBlob(bytes).stream().pipeThrough(new CompressionStream('deflate'));
    return new Response(stream).blob();
}

function bytesBlob(bytes: Uint8Array): Blob {
    const copy = new ArrayBuffer(bytes.byteLength);
    new Uint8Array(copy).set(bytes);
    return new Blob([copy]);
}
