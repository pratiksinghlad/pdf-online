import React, { createContext, useContext, useReducer, useCallback, useEffect, useRef } from 'react';
import type { ImageFileInfo, ConvertProgress, ImageToPDFOptions } from '../types/image';
import { generateId, downloadBlob } from '../utils';
import { isAcceptedImageFile } from '../utils/imageFiles';
import { readImageListFacts, thumbEdgeSize, type ImageListFacts } from '../utils/imageSize';
import { yieldToMain } from '../utils/yieldToMain';
import { requestPreview, stopPreviewWorker } from '../workers/imagePreviewQueue';
import { runImagePdfJob } from '../workers/runImagePdfJob';
import ImageToPdfWorker from '../workers/imageToPdf.worker?worker';

const LARGE_FILE = 8 * 1024 * 1024;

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

function revokePreview(url: string | null): void {
    if (url?.startsWith('blob:')) URL.revokeObjectURL(url);
}

function generatePDFFilename(): string {
    const stamp = new Date().toISOString().replace(/[:-]/g, '').replace('T', '_').split('.')[0];
    return `images_to_pdf_${stamp}.pdf`;
}

async function runPool<T>(items: readonly T[], limit: number, task: (item: T) => Promise<void>): Promise<void> {
    if (items.length === 0) return;
    let next = 0;
    const workers = Array.from({ length: Math.min(limit, items.length) }, async () => {
        while (next < items.length) {
            const current = next;
            next += 1;
            const item = items[current];
            if (item) await task(item);
        }
    });
    await Promise.all(workers);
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
            stopPreviewWorker();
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
    const limit = files.some((file) => file.size >= LARGE_FILE) ? 1 : 2;
    await runPool(files, limit, (fileInfo) => loadPreview(fileInfo, dispatch, mountedRef));
}

async function loadPreview(
    fileInfo: ImageFileInfo,
    dispatch: React.Dispatch<ImageToPDFAction>,
    mountedRef: React.RefObject<boolean>,
): Promise<void> {
    await yieldToMain();
    if (!mountedRef.current) return;
    try {
        const facts = await readImageListFacts(fileInfo.file);
        const previewUrl = await previewUrlFor(fileInfo.file, facts);
        if (!mountedRef.current) {
            revokePreview(previewUrl);
            return;
        }
        dispatch({
            type: 'UPDATE_FILE',
            payload: {
                id: fileInfo.id,
                updates: {
                    width: facts.width,
                    height: facts.height,
                    previewUrl,
                    isLoading: false,
                    error: null,
                },
            },
        });
    } catch {
        if (!mountedRef.current) return;
        dispatch({
            type: 'UPDATE_FILE',
            payload: { id: fileInfo.id, updates: { isLoading: false, error: null } },
        });
    }
}

async function previewUrlFor(file: Blob, facts: ImageListFacts): Promise<string | null> {
    if (facts.thumbBytes) return urlFromThumb(facts.thumbBytes);
    if (!facts.scaledPreview) return null;
    const target = facts.width > 0 && facts.height > 0 ? thumbEdgeSize(facts.width, facts.height) : { width: 160, height: 0 };
    const blob = await requestPreview(file, target.width, target.height);
    return blob ? URL.createObjectURL(blob) : null;
}

function urlFromThumb(bytes: Uint8Array): string {
    const copy = new ArrayBuffer(bytes.byteLength);
    new Uint8Array(copy).set(bytes);
    return URL.createObjectURL(new Blob([copy], { type: 'image/jpeg' }));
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
        const blob = await runImagePdfJob({
            worker: session.ensureWorker(),
            files: state.files,
            mode: state.options.outputMode,
            pageSize: state.options.pageSize,
            orientation: state.options.orientation,
            marginMm: state.options.margin,
            onProgress: (progress, message) => {
                dispatch({ type: 'SET_CONVERT_PROGRESS', payload: { status: 'converting', progress, message } });
            },
            failRef: session.failRef,
        });
        finishConvert(blob, dispatch, session.clearFiles);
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

function finishConvert(blob: Blob, dispatch: React.Dispatch<ImageToPDFAction>, clearFiles: () => void): void {
    downloadBlob(blob, generatePDFFilename());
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

export function useImageToPDF(): ImageToPDFContextValue {
    const context = useContext(ImageToPDFContext);
    if (!context) throw new Error('useImageToPDF must be used within an ImageToPDFProvider');
    return context;
}
