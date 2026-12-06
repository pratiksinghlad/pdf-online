import React, { createContext, useContext, useReducer, useCallback, useEffect, useRef } from 'react';
import type { ImageFileInfo, ConvertProgress, ImageToPDFOptions, ImageOutputMode } from '../types/image';
import { generateId, downloadBlob } from '../utils';
import { makeThumbnailUrl, readImageSize } from '../utils/imageSize';
import ImageToPdfWorker from '../workers/imageToPdf.worker?worker';

const HEIC_EXTENSIONS = new Set(['.heic', '.heif']);
const PREVIEW_POOL = 2;
const CONVERT_TIMEOUT_MS = 180_000;

interface ImageToPDFState {
    files: ImageFileInfo[];
    convertProgress: ConvertProgress;
    options: ImageToPDFOptions;
    isLoading: boolean;
    error: string | null;
}

type ImageToPDFAction =
    | { type: 'ADD_FILES'; payload: ImageFileInfo[] }
    | { type: 'REMOVE_FILE'; payload: string }
    | { type: 'UPDATE_FILE'; payload: { id: string; updates: Partial<ImageFileInfo> } }
    | { type: 'REORDER_FILES'; payload: ImageFileInfo[] }
    | { type: 'MOVE_FILE'; payload: { fromIndex: number; toIndex: number } }
    | { type: 'CLEAR_FILES' }
    | { type: 'SET_CONVERT_PROGRESS'; payload: ConvertProgress }
    | { type: 'SET_OPTIONS'; payload: Partial<ImageToPDFOptions> }
    | { type: 'SET_LOADING'; payload: boolean }
    | { type: 'SET_ERROR'; payload: string | null };

const defaultOptions: ImageToPDFOptions = {
    pageSize: 'A4',
    orientation: 'auto',
    margin: 10,
    outputMode: 'original',
};

const initialState: ImageToPDFState = {
    files: [],
    convertProgress: { status: 'idle', progress: 0, message: '' },
    options: defaultOptions,
    isLoading: false,
    error: null,
};

function imageToPDFReducer(state: ImageToPDFState, action: ImageToPDFAction): ImageToPDFState {
    switch (action.type) {
        case 'ADD_FILES':
            return { ...state, files: [...state.files, ...action.payload], error: null };
        case 'REMOVE_FILE':
            return { ...state, files: state.files.filter((file) => file.id !== action.payload) };
        case 'UPDATE_FILE':
            return {
                ...state,
                files: state.files.map((file) =>
                    file.id === action.payload.id ? { ...file, ...action.payload.updates } : file
                ),
            };
        case 'REORDER_FILES':
            return { ...state, files: action.payload };
        case 'MOVE_FILE':
            return { ...state, files: moveItem(state.files, action.payload.fromIndex, action.payload.toIndex) };
        case 'CLEAR_FILES':
            return { ...state, files: [], convertProgress: initialState.convertProgress };
        case 'SET_CONVERT_PROGRESS':
            return { ...state, convertProgress: action.payload };
        case 'SET_OPTIONS':
            return { ...state, options: { ...state.options, ...action.payload } };
        case 'SET_LOADING':
            return { ...state, isLoading: action.payload };
        case 'SET_ERROR':
            return { ...state, error: action.payload };
        default:
            return state;
    }
}

function moveItem(files: ImageFileInfo[], fromIndex: number, toIndex: number): ImageFileInfo[] {
    const next = [...files];
    const [moved] = next.splice(fromIndex, 1);
    if (!moved) return files;
    next.splice(toIndex, 0, moved);
    return next;
}

interface ImageToPDFContextValue extends ImageToPDFState {
    addFiles: (files: File[]) => Promise<void>;
    removeFile: (id: string) => void;
    reorderFiles: (files: ImageFileInfo[]) => void;
    moveFile: (fromIndex: number, toIndex: number) => void;
    moveFileToTop: (id: string) => void;
    moveFileToBottom: (id: string) => void;
    clearFiles: () => void;
    convertToPDF: () => Promise<void>;
    setOptions: (options: Partial<ImageToPDFOptions>) => void;
}

const ImageToPDFContext = createContext<ImageToPDFContextValue | null>(null);

function isHeicFile(file: File): boolean {
    if (file.type === 'image/heic' || file.type === 'image/heif') return true;
    const extension = '.' + file.name.split('.').pop()?.toLowerCase();
    return HEIC_EXTENSIONS.has(extension);
}

function isAcceptedImageFile(file: File): boolean {
    return file.type.startsWith('image/') || isHeicFile(file);
}

function revokePreview(url: string | null): void {
    if (url?.startsWith('blob:')) URL.revokeObjectURL(url);
}

function generatePDFFilename(): string {
    const stamp = new Date().toISOString().replace(/[:-]/g, '').replace('T', '_').split('.')[0];
    return `images_to_pdf_${stamp}.pdf`;
}

async function imageBlob(file: File): Promise<Blob> {
    if (!isHeicFile(file)) return file;
    const heic2any = (await import('heic2any')).default;
    const converted = await heic2any({ blob: file, toType: 'image/jpeg', quality: 0.92 });
    const blob = Array.isArray(converted) ? converted[0] : converted;
    if (!blob) throw new Error('Could not read a HEIC image');
    return blob;
}

async function runPool<T>(items: readonly T[], task: (item: T) => Promise<void>): Promise<void> {
    if (items.length === 0) return;
    let next = 0;
    const workers = Array.from({ length: Math.min(PREVIEW_POOL, items.length) }, async () => {
        while (next < items.length) {
            const item = items[next];
            next += 1;
            if (item) await task(item);
        }
    });
    await Promise.all(workers);
}

interface WorkerSuccess {
    id: string;
    type: 'done';
    buffer: ArrayBuffer;
}

interface WorkerProgress {
    id: string;
    type: 'progress';
    progress: number;
    message: string;
}

interface WorkerFailure {
    id: string;
    type: 'error';
    message: string;
}

function isWorkerMessage(value: unknown): value is WorkerSuccess | WorkerProgress | WorkerFailure {
    if (!value || typeof value !== 'object') return false;
    const record = value as Record<string, unknown>;
    return typeof record.id === 'string' && typeof record.type === 'string';
}

export function ImageToPDFProvider({ children }: { children: React.ReactNode }) {
    const value = useImageToPdfState();
    return <ImageToPDFContext.Provider value={value}>{children}</ImageToPDFContext.Provider>;
}

function useImageToPdfState(): ImageToPDFContextValue {
    const [state, dispatch] = useReducer(imageToPDFReducer, initialState);
    const mountedRef = useRef(true);
    const filesRef = useRef(state.files);
    filesRef.current = state.files;
    useEffect(() => {
        mountedRef.current = true;
        return () => {
            mountedRef.current = false;
            for (const file of filesRef.current) revokePreview(file.previewUrl);
        };
    }, []);
    const addFiles = useAddFiles(dispatch, mountedRef);
    const fileActions = useFileActions(state.files, dispatch);
    const convertToPDF = usePdfConvert(state, dispatch, fileActions.clearFiles);
    const setOptions = useCallback((options: Partial<ImageToPDFOptions>) => {
        dispatch({ type: 'SET_OPTIONS', payload: options });
    }, []);
    return { ...state, addFiles, ...fileActions, convertToPDF, setOptions };
}

function useAddFiles(dispatch: React.Dispatch<ImageToPDFAction>, mountedRef: React.RefObject<boolean>) {
    return useCallback(async (files: File[]) => {
        const validFiles = files.filter(isAcceptedImageFile);
        if (validFiles.length === 0) {
            dispatch({
                type: 'SET_ERROR',
                payload: 'Please select valid image files (JPG, PNG, WebP, HEIC, TIFF, AVIF, BMP…)',
            });
            return;
        }
        const newFiles = validFiles.map((file) => fileEntry(file));
        dispatch({ type: 'ADD_FILES', payload: newFiles });
        await loadPreviews(newFiles, dispatch, mountedRef);
    }, [dispatch, mountedRef]);
}

function useFileActions(files: ImageFileInfo[], dispatch: React.Dispatch<ImageToPDFAction>) {
    const removeFile = useCallback((id: string) => {
        revokePreview(files.find((item) => item.id === id)?.previewUrl ?? null);
        dispatch({ type: 'REMOVE_FILE', payload: id });
    }, [files, dispatch]);
    const reorderFiles = useCallback((next: ImageFileInfo[]) => {
        dispatch({ type: 'REORDER_FILES', payload: next });
    }, [dispatch]);
    const moveFile = useCallback((fromIndex: number, toIndex: number) => {
        dispatch({ type: 'MOVE_FILE', payload: { fromIndex, toIndex } });
    }, [dispatch]);
    const moveFileToTop = useCallback((id: string) => {
        const index = files.findIndex((file) => file.id === id);
        if (index > 0) dispatch({ type: 'MOVE_FILE', payload: { fromIndex: index, toIndex: 0 } });
    }, [files, dispatch]);
    const moveFileToBottom = useCallback((id: string) => {
        const index = files.findIndex((file) => file.id === id);
        const last = files.length - 1;
        if (index >= 0 && index < last) dispatch({ type: 'MOVE_FILE', payload: { fromIndex: index, toIndex: last } });
    }, [files, dispatch]);
    const clearFiles = useCallback(() => {
        for (const file of files) revokePreview(file.previewUrl);
        dispatch({ type: 'CLEAR_FILES' });
    }, [files, dispatch]);
    return { removeFile, reorderFiles, moveFile, moveFileToTop, moveFileToBottom, clearFiles };
}

function usePdfConvert(
    state: ImageToPDFState,
    dispatch: React.Dispatch<ImageToPDFAction>,
    clearFiles: () => void,
) {
    const workerRef = useRef<Worker | null>(null);
    const busyRef = useRef(false);
    const failRef = useRef<((error: Error) => void) | null>(null);
    useEffect(() => () => {
        workerRef.current?.terminate();
    }, []);
    const ensureWorker = useCallback(
        () => openWorker(workerRef, (error) => failRef.current?.(error)),
        [],
    );
    return useCallback(
        () => startConvert({ state, dispatch, clearFiles, ensureWorker, workerRef, busyRef, failRef }),
        [state, dispatch, clearFiles, ensureWorker],
    );
}

function fileEntry(file: File): ImageFileInfo {
    return {
        id: generateId(),
        file,
        name: file.name,
        size: file.size,
        width: 0,
        height: 0,
        thumbnailUrl: null,
        previewUrl: null,
        isLoading: true,
        error: null,
    };
}

async function loadPreviews(
    files: ImageFileInfo[],
    dispatch: React.Dispatch<ImageToPDFAction>,
    mountedRef: React.RefObject<boolean>,
): Promise<void> {
    await runPool(files, async (fileInfo) => {
        const [size, previewUrl] = await Promise.all([
            readImageSize(fileInfo.file),
            makeThumbnailUrl(fileInfo.file),
        ]);
        if (!mountedRef.current) {
            revokePreview(previewUrl);
            return;
        }
        dispatch({
            type: 'UPDATE_FILE',
            payload: {
                id: fileInfo.id,
                updates: {
                    width: size?.width ?? 0,
                    height: size?.height ?? 0,
                    previewUrl,
                    isLoading: false,
                    error: null,
                },
            },
        });
    });
}

interface ConvertSession {
    state: ImageToPDFState;
    dispatch: React.Dispatch<ImageToPDFAction>;
    clearFiles: () => void;
    ensureWorker: () => Worker;
    workerRef: React.RefObject<Worker | null>;
    busyRef: React.RefObject<boolean>;
    failRef: React.RefObject<((error: Error) => void) | null>;
}

async function startConvert(session: ConvertSession): Promise<void> {
    const { state, dispatch, busyRef } = session;
    if (state.files.length === 0 || busyRef.current) {
        if (state.files.length === 0) dispatch({ type: 'SET_ERROR', payload: 'No images to convert' });
        return;
    }
    busyRef.current = true;
    dispatch({
        type: 'SET_CONVERT_PROGRESS',
        payload: { status: 'loading', progress: 4, message: 'Starting conversion…' },
    });
    try {
        const buffer = await convertInWorker({
            worker: session.ensureWorker(),
            files: state.files,
            options: state.options,
            dispatch,
            failRef: session.failRef,
        });
        finishConvert(buffer, dispatch, session.clearFiles);
    } catch (error) {
        failConvert(error, session.workerRef, dispatch);
    } finally {
        busyRef.current = false;
        session.failRef.current = null;
    }
}

function openWorker(workerRef: React.RefObject<Worker | null>, fail: (error: Error) => void): Worker {
    if (workerRef.current) return workerRef.current;
    const worker = new ImageToPdfWorker();
    worker.onerror = () => {
        worker.terminate();
        workerRef.current = null;
        fail(new Error('Conversion stopped. Please try again.'));
    };
    workerRef.current = worker;
    return worker;
}

function finishConvert(buffer: ArrayBuffer, dispatch: React.Dispatch<ImageToPDFAction>, clearFiles: () => void): void {
    downloadBlob(buffer, generatePDFFilename());
    dispatch({
        type: 'SET_CONVERT_PROGRESS',
        payload: { status: 'complete', progress: 100, message: 'Download started!' },
    });
    window.setTimeout(() => {
        clearFiles();
        dispatch({ type: 'SET_CONVERT_PROGRESS', payload: initialState.convertProgress });
    }, 3000);
}

function failConvert(
    error: unknown,
    workerRef: React.RefObject<Worker | null>,
    dispatch: React.Dispatch<ImageToPDFAction>,
): void {
    const message = error instanceof Error ? error.message : 'Failed to convert images to PDF';
    if (message.startsWith('Conversion took too long')) {
        workerRef.current?.terminate();
        workerRef.current = null;
    }
    dispatch({ type: 'SET_CONVERT_PROGRESS', payload: { status: 'error', progress: 0, message } });
}

interface WorkerJob {
    worker: Worker;
    files: ImageFileInfo[];
    options: ImageToPDFOptions;
    dispatch: React.Dispatch<ImageToPDFAction>;
    failRef: React.RefObject<((error: Error) => void) | null>;
}

async function convertInWorker(job: WorkerJob): Promise<ArrayBuffer> {
    const { worker, options, dispatch } = job;
    const blobs: Blob[] = [];
    for (const file of job.files) blobs.push(await imageBlob(file.file));
    const id = generateId();
    return new Promise((resolve, reject) => {
        job.failRef.current = reject;
        const timeoutId = window.setTimeout(() => {
            worker.removeEventListener('message', onMessage);
            reject(new Error('Conversion took too long. Try Compress, or fewer images.'));
        }, CONVERT_TIMEOUT_MS);
        const onMessage = (event: MessageEvent) => {
            handleWorkerMessage(event.data, id, {
                onProgress: (progress, message) => {
                    dispatch({ type: 'SET_CONVERT_PROGRESS', payload: { status: 'converting', progress, message } });
                },
                onDone: (buffer) => {
                    window.clearTimeout(timeoutId);
                    worker.removeEventListener('message', onMessage);
                    resolve(buffer);
                },
                onError: (message) => {
                    window.clearTimeout(timeoutId);
                    worker.removeEventListener('message', onMessage);
                    reject(new Error(message));
                },
            });
        };
        worker.addEventListener('message', onMessage);
        worker.postMessage({
            id,
            mode: options.outputMode satisfies ImageOutputMode,
            pageSize: options.pageSize,
            orientation: options.orientation,
            marginMm: options.margin,
            files: blobs.map((blob) => ({ blob })),
        });
    });
}

function handleWorkerMessage(
    data: unknown,
    id: string,
    handlers: {
        onProgress: (progress: number, message: string) => void;
        onDone: (buffer: ArrayBuffer) => void;
        onError: (message: string) => void;
    },
): void {
    if (!isWorkerMessage(data) || data.id !== id) return;
    if (data.type === 'progress' && typeof data.progress === 'number' && typeof data.message === 'string') {
        handlers.onProgress(data.progress, data.message);
        return;
    }
    if (data.type === 'done' && data.buffer instanceof ArrayBuffer) {
        handlers.onDone(data.buffer);
        return;
    }
    if (data.type === 'error') handlers.onError(data.message || 'Could not build the PDF');
}

export function useImageToPDF(): ImageToPDFContextValue {
    const context = useContext(ImageToPDFContext);
    if (!context) throw new Error('useImageToPDF must be used within an ImageToPDFProvider');
    return context;
}
