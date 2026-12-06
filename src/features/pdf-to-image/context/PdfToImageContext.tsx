import React, { createContext, useContext, useReducer, useCallback } from 'react';
import type { PDFDocumentProxy } from 'pdfjs-dist';
import { generateId, isValidPDF, downloadBlob } from '../../../utils';
import { yieldToMain } from '../../../utils/yieldToMain';
import { loadPdfjs } from '../../../utils/pdfjs';

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

export type ImageFormat = 'png' | 'jpeg';
export type ScaleOption = 1 | 2 | 3;

export interface RenderedPage {
    id: string;
    pageIndex: number;       // 0-based
    thumbnailUrl: string | null;
    imageBlob: Blob | null;
    isSelected: boolean;
    width: number;
    height: number;
}

export interface PdfToImageFileInfo {
    id: string;
    file: File;
    name: string;
    size: number;
    pageCount: number;
    isLoading: boolean;
    arrayBuffer: ArrayBuffer | null;
    error: string | null;
}

export interface ConversionOptions {
    format: ImageFormat;
    scale: ScaleOption;
    jpegQuality: number; // 0.0 – 1.0, only used when format === 'jpeg'
}

export interface PdfToImageProgress {
    status: 'idle' | 'loading' | 'rendering' | 'zipping' | 'complete' | 'error';
    progress: number;
    message: string;
}

// ---------------------------------------------------------------------------
// State & Actions
// ---------------------------------------------------------------------------

interface PdfToImageState {
    file: PdfToImageFileInfo | null;
    pages: RenderedPage[];
    options: ConversionOptions;
    progress: PdfToImageProgress;
    isRendering: boolean;
}

type PdfToImageAction =
    | { type: 'SET_FILE'; payload: PdfToImageFileInfo }
    | { type: 'UPDATE_FILE'; payload: Partial<PdfToImageFileInfo> }
    | { type: 'CLEAR_FILE' }
    | { type: 'SET_PAGES'; payload: RenderedPage[] }
    | { type: 'UPDATE_PAGE'; payload: { id: string; data: Partial<RenderedPage> } }
    | { type: 'TOGGLE_SELECT'; payload: string }
    | { type: 'SELECT_ALL' }
    | { type: 'DESELECT_ALL' }
    | { type: 'SET_OPTIONS'; payload: Partial<ConversionOptions> }
    | { type: 'SET_PROGRESS'; payload: PdfToImageProgress }
    | { type: 'SET_RENDERING'; payload: boolean };

const DEFAULT_OPTIONS: ConversionOptions = {
    format: 'png',
    scale: 1,
    jpegQuality: 0.92,
};

const INITIAL_PROGRESS: PdfToImageProgress = { status: 'idle', progress: 0, message: '' };

const initialState: PdfToImageState = {
    file: null,
    pages: [],
    options: DEFAULT_OPTIONS,
    progress: INITIAL_PROGRESS,
    isRendering: false,
};

// ---------------------------------------------------------------------------
// Reducer
// ---------------------------------------------------------------------------

function reducer(state: PdfToImageState, action: PdfToImageAction): PdfToImageState {
    switch (action.type) {
        case 'SET_FILE':
            return { ...state, file: action.payload };

        case 'UPDATE_FILE':
            if (!state.file) return state;
            return { ...state, file: { ...state.file, ...action.payload } };

        case 'CLEAR_FILE':
            return { ...initialState };

        case 'SET_PAGES':
            return { ...state, pages: action.payload };

        case 'UPDATE_PAGE':
            return {
                ...state,
                pages: state.pages.map((p) =>
                    p.id === action.payload.id ? { ...p, ...action.payload.data } : p
                ),
            };

        case 'TOGGLE_SELECT':
            return {
                ...state,
                pages: state.pages.map((p) =>
                    p.id === action.payload ? { ...p, isSelected: !p.isSelected } : p
                ),
            };

        case 'SELECT_ALL':
            return { ...state, pages: state.pages.map((p) => ({ ...p, isSelected: true })) };

        case 'DESELECT_ALL':
            return { ...state, pages: state.pages.map((p) => ({ ...p, isSelected: false })) };

        case 'SET_OPTIONS':
            return { ...state, options: { ...state.options, ...action.payload } };

        case 'SET_PROGRESS':
            return { ...state, progress: action.payload };

        case 'SET_RENDERING':
            return { ...state, isRendering: action.payload };

        default:
            return state;
    }
}

// ---------------------------------------------------------------------------
// Context interface
// ---------------------------------------------------------------------------

interface PdfToImageContextValue extends PdfToImageState {
    addFile: (files: File[]) => Promise<void>;
    removeFile: () => void;
    setOptions: (opts: Partial<ConversionOptions>) => void;
    renderPages: () => Promise<void>;
    toggleSelect: (id: string) => void;
    selectAll: () => void;
    deselectAll: () => void;
    downloadPage: (id: string) => void;
    downloadSelected: () => Promise<void>;
    downloadAllAsZip: () => Promise<void>;
    selectedCount: number;
}

const PdfToImageContext = createContext<PdfToImageContextValue | null>(null);

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function getFileExtension(format: ImageFormat): string {
    return format === 'jpeg' ? 'jpg' : 'png';
}

function getMimeType(format: ImageFormat): string {
    return `image/${format}`;
}

interface PageRender {
    doc: PDFDocumentProxy;
    pageNumber: number;
    scale: number;
    format: ImageFormat;
    jpegQuality: number;
    canvas: HTMLCanvasElement;
}

/** One render per page. The thumbnail is a shrink of that same canvas. */
async function renderPageToBlob(request: PageRender): Promise<{ blob: Blob; width: number; height: number; thumbnailUrl: string }> {
    const page = await request.doc.getPage(request.pageNumber);
    try {
        const base = page.getViewport({ scale: 1 });
        const viewport = page.getViewport({ scale: request.scale });
        request.canvas.width = Math.max(1, Math.floor(viewport.width));
        request.canvas.height = Math.max(1, Math.floor(viewport.height));
        const context = request.canvas.getContext('2d');
        if (!context) throw new Error('Canvas is not available in this browser');
        await page.render({ canvasContext: context, viewport, canvas: request.canvas }).promise;
        const blob = await canvasToBlob(request.canvas, request.format, request.jpegQuality);
        return {
            blob,
            width: viewport.width,
            height: viewport.height,
            thumbnailUrl: shrinkThumbnail(request.canvas, base.height),
        };
    } finally {
        page.cleanup();
    }
}

async function countPdfPages(file: Blob): Promise<number> {
    const url = URL.createObjectURL(file);
    try {
        const pdfjs = await loadPdfjs();
        const task = pdfjs.getDocument({ url });
        const doc = await task.promise;
        const count = doc.numPages;
        await doc.cleanup();
        await task.destroy();
        return count;
    } finally {
        URL.revokeObjectURL(url);
    }
}

function canvasToBlob(canvas: HTMLCanvasElement, format: ImageFormat, jpegQuality: number): Promise<Blob> {
    return new Promise((resolve, reject) => {
        canvas.toBlob(
            (blob) => (blob ? resolve(blob) : reject(new Error('Could not encode this page'))),
            getMimeType(format),
            format === 'jpeg' ? jpegQuality : undefined,
        );
    });
}

function shrinkThumbnail(source: HTMLCanvasElement, pageHeight: number): string {
    const thumbHeight = Math.max(1, Math.round(Math.min(200, pageHeight)));
    const thumbWidth = Math.max(1, Math.round(source.width * (thumbHeight / source.height)));
    const thumb = document.createElement('canvas');
    thumb.width = thumbWidth;
    thumb.height = thumbHeight;
    const context = thumb.getContext('2d');
    if (!context) return '';
    context.drawImage(source, 0, 0, thumbWidth, thumbHeight);
    return thumb.toDataURL('image/jpeg', 0.7);
}

// ---------------------------------------------------------------------------
// Provider
// ---------------------------------------------------------------------------

export function PdfToImageProvider({ children }: { children: React.ReactNode }) {
    const [state, dispatch] = useReducer(reducer, initialState);

    // -- Load PDF --
    const addFile = useCallback(async (files: File[]) => {
        const pdf = files.find(isValidPDF);
        if (!pdf) return;

        const skeleton: PdfToImageFileInfo = {
            id: generateId(),
            file: pdf,
            name: pdf.name,
            size: pdf.size,
            pageCount: 0,
            isLoading: true,
            arrayBuffer: null,
            error: null,
        };

        dispatch({ type: 'SET_FILE', payload: skeleton });
        dispatch({ type: 'SET_PAGES', payload: [] });
        dispatch({ type: 'SET_PROGRESS', payload: INITIAL_PROGRESS });

        try {
            const pageCount = await countPdfPages(pdf);

            // Initialize page placeholders
            const pages: RenderedPage[] = Array.from({ length: pageCount }, (_, i) => ({
                id: generateId(),
                pageIndex: i,
                thumbnailUrl: null,
                imageBlob: null,
                isSelected: true,
                width: 0,
                height: 0,
            }));

            dispatch({ type: 'SET_PAGES', payload: pages });
            dispatch({
                type: 'UPDATE_FILE',
                payload: { pageCount, isLoading: false, arrayBuffer: null },
            });
        } catch (err) {
            dispatch({
                type: 'UPDATE_FILE',
                payload: {
                    isLoading: false,
                    error: err instanceof Error ? err.message : 'Failed to load PDF',
                },
            });
        }
    }, []);

    const removeFile = useCallback(() => {
        dispatch({ type: 'CLEAR_FILE' });
    }, []);

    const setOptions = useCallback((opts: Partial<ConversionOptions>) => {
        dispatch({ type: 'SET_OPTIONS', payload: opts });
    }, []);

    // -- Render all pages to images --
    const renderPages = useCallback(async () => {
        const { file, pages, options } = state;
        if (!file || pages.length === 0) return;

        dispatch({ type: 'SET_RENDERING', payload: true });
        dispatch({
            type: 'SET_PROGRESS',
            payload: { status: 'rendering', progress: 0, message: 'Rendering pages…' },
        });

        try {
            const pdfjsLib = await loadPdfjs();
            const url = URL.createObjectURL(file.file);
            const task = pdfjsLib.getDocument({ url });
            const doc = await task.promise;
            const canvas = document.createElement('canvas');
            try {
                for (let index = 0; index < pages.length; index += 1) {
                    const page = pages[index];
                    if (!page) continue;
                    const rendered = await renderPageToBlob({
                        doc,
                        pageNumber: page.pageIndex + 1,
                        scale: options.scale,
                        format: options.format,
                        jpegQuality: options.jpegQuality,
                        canvas,
                    });
                    dispatch({
                        type: 'UPDATE_PAGE',
                        payload: {
                            id: page.id,
                            data: {
                                imageBlob: rendered.blob,
                                width: rendered.width,
                                height: rendered.height,
                                thumbnailUrl: rendered.thumbnailUrl,
                            },
                        },
                    });
                    dispatch({
                        type: 'SET_PROGRESS',
                        payload: {
                            status: 'rendering',
                            progress: Math.round(((index + 1) / pages.length) * 100),
                            message: `Rendered ${index + 1} of ${pages.length} pages`,
                        },
                    });
                    await yieldToMain();
                }
            } finally {
                canvas.width = 0;
                canvas.height = 0;
                await doc.cleanup();
                await task.destroy();
                URL.revokeObjectURL(url);
            }

            dispatch({
                type: 'SET_PROGRESS',
                payload: { status: 'complete', progress: 100, message: 'Rendering complete!' },
            });
            setTimeout(() => {
                dispatch({ type: 'SET_PROGRESS', payload: INITIAL_PROGRESS });
            }, 3000);
        } catch (err) {
            dispatch({
                type: 'SET_PROGRESS',
                payload: {
                    status: 'error',
                    progress: 0,
                    message: err instanceof Error ? err.message : 'Rendering failed',
                },
            });
        } finally {
            dispatch({ type: 'SET_RENDERING', payload: false });
        }
    }, [state]);

    // -- Selection --
    const toggleSelect = useCallback((id: string) => {
        dispatch({ type: 'TOGGLE_SELECT', payload: id });
    }, []);

    const selectAll = useCallback(() => {
        dispatch({ type: 'SELECT_ALL' });
    }, []);

    const deselectAll = useCallback(() => {
        dispatch({ type: 'DESELECT_ALL' });
    }, []);

    // -- Download single page --
    const downloadPage = useCallback(
        (id: string) => {
            const page = state.pages.find((p) => p.id === id);
            if (!page?.imageBlob || !state.file) return;

            const baseName = state.file.name.replace(/\.pdf$/i, '');
            const ext = getFileExtension(state.options.format);
            const fileName = `${baseName}_${page.pageIndex + 1}.${ext}`;

            downloadBlob(page.imageBlob, fileName);
        },
        [state.pages, state.file, state.options.format],
    );

    // -- Download selected as ZIP --
    const downloadSelected = useCallback(async () => {
        const { file, pages, options } = state;
        if (!file) return;

        const selected = pages.filter((p) => p.isSelected && p.imageBlob);
        if (selected.length === 0) return;

        // Single file: download directly
        if (selected.length === 1) {
            const page = selected[0];
            const baseName = file.name.replace(/\.pdf$/i, '');
            const ext = getFileExtension(options.format);
            downloadBlob(page.imageBlob!, `${baseName}_${page.pageIndex + 1}.${ext}`);
            return;
        }

        dispatch({
            type: 'SET_PROGRESS',
            payload: { status: 'zipping', progress: 0, message: 'Creating ZIP…' },
        });

        try {
            const JSZip = (await import('jszip')).default;
            const zip = new JSZip();
            const baseName = file.name.replace(/\.pdf$/i, '');
            const ext = getFileExtension(options.format);

            for (const page of selected) {
                zip.file(`${baseName}_${page.pageIndex + 1}.${ext}`, page.imageBlob!);
            }

            const blob = await zip.generateAsync(
                { type: 'blob', compression: 'STORE' },
                (meta) => {
                    dispatch({
                        type: 'SET_PROGRESS',
                        payload: {
                            status: 'zipping',
                            progress: Math.round(meta.percent),
                            message: `Zipping… ${Math.round(meta.percent)}%`,
                        },
                    });
                },
            );

            downloadBlob(blob, `${baseName}_images.zip`);

            dispatch({
                type: 'SET_PROGRESS',
                payload: { status: 'complete', progress: 100, message: 'Download started!' },
            });
            setTimeout(() => {
                dispatch({ type: 'SET_PROGRESS', payload: INITIAL_PROGRESS });
            }, 3000);
        } catch (err) {
            dispatch({
                type: 'SET_PROGRESS',
                payload: {
                    status: 'error',
                    progress: 0,
                    message: err instanceof Error ? err.message : 'ZIP creation failed',
                },
            });
        }
    }, [state]);

    // -- Download ALL as ZIP --
    const downloadAllAsZip = useCallback(async () => {
        const { file, pages, options } = state;
        if (!file) return;

        const withBlobs = pages.filter((p) => p.imageBlob);
        if (withBlobs.length === 0) return;

        dispatch({
            type: 'SET_PROGRESS',
            payload: { status: 'zipping', progress: 0, message: 'Creating ZIP…' },
        });

        try {
            const JSZip = (await import('jszip')).default;
            const zip = new JSZip();
            const baseName = file.name.replace(/\.pdf$/i, '');
            const ext = getFileExtension(options.format);

            for (const page of withBlobs) {
                zip.file(`${baseName}_${page.pageIndex + 1}.${ext}`, page.imageBlob!);
            }

            const blob = await zip.generateAsync(
                { type: 'blob', compression: 'STORE' },
                (meta) => {
                    dispatch({
                        type: 'SET_PROGRESS',
                        payload: {
                            status: 'zipping',
                            progress: Math.round(meta.percent),
                            message: `Zipping… ${Math.round(meta.percent)}%`,
                        },
                    });
                },
            );

            downloadBlob(blob, `${baseName}_images.zip`);

            dispatch({
                type: 'SET_PROGRESS',
                payload: { status: 'complete', progress: 100, message: 'Download started!' },
            });
            setTimeout(() => {
                dispatch({ type: 'SET_PROGRESS', payload: INITIAL_PROGRESS });
            }, 3000);
        } catch (err) {
            dispatch({
                type: 'SET_PROGRESS',
                payload: {
                    status: 'error',
                    progress: 0,
                    message: err instanceof Error ? err.message : 'ZIP creation failed',
                },
            });
        }
    }, [state]);

    const selectedCount = state.pages.filter((p) => p.isSelected).length;

    const value: PdfToImageContextValue = {
        ...state,
        addFile,
        removeFile,
        setOptions,
        renderPages,
        toggleSelect,
        selectAll,
        deselectAll,
        downloadPage,
        downloadSelected,
        downloadAllAsZip,
        selectedCount,
    };

    return <PdfToImageContext.Provider value={value}>{children}</PdfToImageContext.Provider>;
}

// ---------------------------------------------------------------------------
// Hook
// ---------------------------------------------------------------------------

export function usePdfToImage(): PdfToImageContextValue {
    const ctx = useContext(PdfToImageContext);
    if (!ctx) throw new Error('usePdfToImage must be used within a PdfToImageProvider');
    return ctx;
}
