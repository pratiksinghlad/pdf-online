import type { FileProcessor } from './core';
import { buildImagesPdf, nativeImageLayout } from '../imagePdfCore';

export class ImageToPdfProcessor implements FileProcessor {
    async process(buffer: ArrayBuffer, name: string): Promise<ArrayBuffer> {
        try {
            const saved = await buildImagesPdf([new Uint8Array(buffer)], nativeImageLayout);
            return saved.buffer.slice(saved.byteOffset, saved.byteOffset + saved.byteLength) as ArrayBuffer;
        } catch (error) {
            const reason = error instanceof Error ? error.message : 'Unknown error';
            throw new Error(`Failed to convert image ${name} to PDF: ${reason}`);
        }
    }
}
