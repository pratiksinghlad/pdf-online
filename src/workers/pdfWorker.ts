/**
 * PDF Merge Worker
 * Handles heavy PDF operations in a separate thread
 * Uses transferable objects to minimize memory copying
 */
import { PDFDocument } from 'pdf-lib';
import { MergeOrchestrator } from './processors/orchestrator';
import { addImagePage, nativeImageLayout } from './imagePdfCore';

interface MergeInput {
    files: {
        id: string;
        buffer: ArrayBuffer;
        name: string;
        type?: string;
    }[];
    pageOrder?: { fileId: string; pageIndex: number }[];
}

interface MergeResult {
    success: boolean;
    data?: ArrayBuffer;
    error?: string;
    pageCount?: number;
}

interface GetPageCountInput {
    buffer: ArrayBuffer;
    type?: string;
}

interface GetPageCountResult {
    success: boolean;
    pageCount?: number;
    error?: string;
}

// Message handler
self.onmessage = async (event: MessageEvent) => {
    const { type, payload, id } = event.data;
    console.log(`Worker received: ${type}`, id);

    try {
        switch (type) {
            case 'merge': {
                console.log('Worker starting merge...');
                const result = await mergePDFs(payload as MergeInput);
                console.log('Worker merge result:', result.success);

                if (result.success && result.data) {
                    // Transfer the ArrayBuffer to avoid copying
                    (self as unknown as {
                        postMessage(message: any, transfer?: Transferable[]): void;
                    }).postMessage({ id, type: 'merge', result }, [result.data]);
                } else {
                    self.postMessage({ id, type: 'merge', result });
                }
                break;
            }

            case 'getPageCount': {
                console.log('Worker getting page count...');
                const result = await getPageCount(payload as GetPageCountInput);
                console.log('Worker page count result:', result.success, result.pageCount);
                self.postMessage({ id, type: 'getPageCount', result });
                break;
            }

            default:
                console.warn('Worker unknown message type:', type);
                self.postMessage({
                    id,
                    type,
                    result: { success: false, error: `Unknown message type: ${type}` },
                });
        }
    } catch (error) {
        console.error('Worker top-level error:', error);
        self.postMessage({
            id,
            type,
            result: {
                success: false,
                error: error instanceof Error ? error.message : 'Unknown worker error occurred',
            },
        });
    }
};

async function appendInOrder(mergedPdf: PDFDocument, files: MergeInput['files']): Promise<string | null> {
    const orchestrator = new MergeOrchestrator();
    for (const source of files) {
        const error = source.type === 'image'
            ? await appendImage(mergedPdf, source.buffer, source.name)
            : await appendNonImage(mergedPdf, orchestrator, source);
        if (error) return error;
    }
    return null;
}

async function appendNonImage(
    mergedPdf: PDFDocument,
    orchestrator: MergeOrchestrator,
    source: MergeInput['files'][number],
): Promise<string | null> {
    const [processed] = await orchestrator.processFiles([{
        buffer: source.buffer,
        name: source.name,
        type: source.type,
    }]);
    if (!processed) return `Failed to process "${source.name}"`;
    return embedPdfFile(mergedPdf, processed.buffer, processed.name);
}

async function appendImage(mergedPdf: PDFDocument, buffer: ArrayBuffer, name: string): Promise<string | null> {
    try {
        await addImagePage(mergedPdf, new Uint8Array(buffer), nativeImageLayout);
        return null;
    } catch (error) {
        const reason = error instanceof Error ? error.message : 'Unknown error';
        return `Failed to process "${name}": ${reason}`;
    }
}

async function embedPdfFile(mergedPdf: PDFDocument, buffer: ArrayBuffer, name: string): Promise<string | null> {
    try {
        if (buffer.byteLength === 0) throw new Error('File buffer is empty');
        const sourceDoc = await loadMergeSource(buffer, name);
        const embeddedPages = await mergedPdf.embedPdf(sourceDoc, sourceDoc.getPageIndices());
        for (const embeddedPage of embeddedPages) {
            const page = mergedPdf.addPage([embeddedPage.width, embeddedPage.height]);
            page.drawPage(embeddedPage, {
                x: 0,
                y: 0,
                width: embeddedPage.width,
                height: embeddedPage.height,
            });
        }
        return null;
    } catch (error) {
        return error instanceof Error ? error.message : `Failed to process "${name}"`;
    }
}

async function loadMergeSource(buffer: ArrayBuffer, name: string): Promise<PDFDocument> {
    try {
        return await PDFDocument.load(new Uint8Array(buffer));
    } catch (loadError) {
        const message = loadError instanceof Error ? loadError.message : String(loadError);
        if (message.toLowerCase().includes('encrypted') || message.toLowerCase().includes('password')) {
            throw new Error(`"${name}" is password protected. Please remove the password and try again.`);
        }
        throw new Error(`Failed to load "${name}". standard PDF library could not open it (Error: ${message})`);
    }
}

/**
 * Merge multiple PDFs into one
 */
async function mergePDFs(input: MergeInput): Promise<MergeResult> {
    const { files } = input;

    if (files.length === 0) {
        return { success: false, error: 'No files to merge' };
    }

    try {
        const mergedPdf = await PDFDocument.create();
        const mergeError = await appendInOrder(mergedPdf, files);
        if (mergeError) return { success: false, error: mergeError };

        // Save with compatibility options
        // Turning off object streams helps some viewers render correctly
        const mergedBytes = await mergedPdf.save({
            useObjectStreams: false,
            addDefaultPage: false,
        });

        const buffer = mergedBytes.buffer.slice(
            mergedBytes.byteOffset,
            mergedBytes.byteOffset + mergedBytes.byteLength
        );

        return {
            success: true,
            data: buffer as ArrayBuffer,
            pageCount: mergedPdf.getPageCount()
        };
    } catch (error) {
        console.error('Merge process fatal error:', error);
        return {
            success: false,
            error: error instanceof Error ? error.message : 'PDF merge failed unexpectedly'
        };
    }
}

/**
 * Get page count from a PDF
 */
async function getPageCount(input: GetPageCountInput): Promise<GetPageCountResult> {
    if (input.type === 'image') return { success: true, pageCount: 1 };
    if (input.type === 'text') return { success: true, pageCount: 1 }; // Fast estimate
    
    try {
        const pdf = await PDFDocument.load(new Uint8Array(input.buffer), {
            ignoreEncryption: true,
        });
        return { success: true, pageCount: pdf.getPageCount() };
    } catch (error) {
        const message = error instanceof Error ? error.message : 'Unknown error';
        if (message.includes('encrypt')) {
            return { success: false, error: 'PDF is encrypted' };
        }
        return { success: false, error: `Failed to read PDF: ${message}` };
    }
}

export { };
