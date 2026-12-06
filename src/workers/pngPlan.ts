import { isPng } from '../utils/imageSize';

export interface PngByteRange {
    start: number;
    end: number;
}

export interface PngPlan {
    width: number;
    height: number;
    bitDepth: number;
    colorType: number;
    interlace: number;
    ranges: PngByteRange[];
    hasTransparency: boolean;
}

const MAX_CHUNKS = 100_000;

/** Walks chunk headers only, so a large PNG is not copied into memory. */
export async function readPngPlan(blob: Blob): Promise<PngPlan | null> {
    if (blob.size < 8) return null;
    const signature = new Uint8Array(await blob.slice(0, 8).arrayBuffer());
    if (!isPng(signature)) return null;
    return walkChunks(blob);
}

async function walkChunks(blob: Blob): Promise<PngPlan | null> {
    const plan = emptyPlan();
    let offset = 8;
    let chunks = 0;
    while (offset + 12 <= blob.size && chunks < MAX_CHUNKS) {
        const header = await readChunkHeader(blob, offset);
        if (!header) return null;
        chunks += 1;
        if (header.type === 'IHDR') applyHeader(plan, await readBytes(blob, offset + 8, 13));
        if (header.type === 'tRNS') plan.hasTransparency = true;
        if (header.type === 'IDAT') plan.ranges.push({ start: offset + 8, end: offset + 8 + header.length });
        offset += 12 + header.length;
        if (header.type === 'IEND') return plan.width > 0 ? plan : null;
    }
    return null;
}

function emptyPlan(): PngPlan {
    return { width: 0, height: 0, bitDepth: 0, colorType: 0, interlace: 1, ranges: [], hasTransparency: false };
}

async function readChunkHeader(blob: Blob, offset: number): Promise<{ length: number; type: string } | null> {
    const bytes = await readBytes(blob, offset, 8);
    if (bytes.length < 8) return null;
    const length = new DataView(bytes.buffer, bytes.byteOffset, 4).getUint32(0);
    if (offset + 12 + length > blob.size) return null;
    const type = String.fromCharCode(bytes[4] ?? 0, bytes[5] ?? 0, bytes[6] ?? 0, bytes[7] ?? 0);
    return { length, type };
}

function applyHeader(plan: PngPlan, bytes: Uint8Array): void {
    if (bytes.length < 13) return;
    const view = new DataView(bytes.buffer, bytes.byteOffset, 13);
    plan.width = view.getUint32(0);
    plan.height = view.getUint32(4);
    plan.bitDepth = bytes[8] ?? 0;
    plan.colorType = bytes[9] ?? 0;
    plan.interlace = bytes[12] ?? 1;
    if ((bytes[10] ?? 1) !== 0 || (bytes[11] ?? 1) !== 0) plan.width = 0;
}

async function readBytes(blob: Blob, offset: number, length: number): Promise<Uint8Array> {
    return new Uint8Array(await blob.slice(offset, offset + length).arrayBuffer());
}
