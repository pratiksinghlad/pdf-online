import React, {
  createContext,
  useContext,
  useReducer,
  useCallback,
  useRef,
  useEffect,
} from "react";
import type { PDFFileInfo, MergeProgress } from "../types";
import {
  generateId,
  readFileAsArrayBuffer,
  isMergeableFile,
  getFileCategory,
  downloadBlob,
  generateMergedFilename,
} from "../utils";
import PDFWorker from "../workers/pdfWorker?worker";
import { mergeWithQpdf } from "../workers/qpdfMergeClient";
import { readPdfPreview } from "../utils/pdfPreview";
import { yieldToMain } from "../utils/yieldToMain";

// State interface
interface PDFState {
  files: PDFFileInfo[];
  mergeProgress: MergeProgress;
  isLoading: boolean;
  error: string | null;
}

// Action types
type PDFAction =
  | { type: "ADD_FILES"; payload: PDFFileInfo[] }
  | { type: "REMOVE_FILE"; payload: string }
  | {
      type: "UPDATE_FILE";
      payload: { id: string; updates: Partial<PDFFileInfo> };
    }
  | { type: "REORDER_FILES"; payload: PDFFileInfo[] }
  | { type: "MOVE_FILE"; payload: { fromIndex: number; toIndex: number } }
  | { type: "CLEAR_FILES" }
  | { type: "SET_MERGE_PROGRESS"; payload: MergeProgress }
  | { type: "SET_LOADING"; payload: boolean }
  | { type: "SET_ERROR"; payload: string | null };

// Initial state
const initialState: PDFState = {
  files: [],
  mergeProgress: { status: "idle", progress: 0, message: "" },
  isLoading: false,
  error: null,
};

// Reducer
function pdfReducer(state: PDFState, action: PDFAction): PDFState {
  switch (action.type) {
    case "ADD_FILES":
      return {
        ...state,
        files: [...state.files, ...action.payload],
        error: null,
      };
    case "REMOVE_FILE":
      return {
        ...state,
        files: state.files.filter((f) => f.id !== action.payload),
      };
    case "UPDATE_FILE":
      return {
        ...state,
        files: state.files.map((f) =>
          f.id === action.payload.id ? { ...f, ...action.payload.updates } : f,
        ),
      };
    case "REORDER_FILES":
      return { ...state, files: action.payload };
    case "MOVE_FILE": {
      const { fromIndex, toIndex } = action.payload;
      const newFiles = [...state.files];
      const [movedFile] = newFiles.splice(fromIndex, 1);
      newFiles.splice(toIndex, 0, movedFile);
      return { ...state, files: newFiles };
    }
    case "CLEAR_FILES":
      return { ...state, files: [], mergeProgress: initialState.mergeProgress };
    case "SET_MERGE_PROGRESS":
      return { ...state, mergeProgress: action.payload };
    case "SET_LOADING":
      return { ...state, isLoading: action.payload };
    case "SET_ERROR":
      return { ...state, error: action.payload };
    default:
      return state;
  }
}

// Context interface
interface PDFContextValue extends PDFState {
  addFiles: (files: File[]) => Promise<void>;
  removeFile: (id: string) => void;
  reorderFiles: (files: PDFFileInfo[]) => void;
  moveFile: (fromIndex: number, toIndex: number) => void;
  moveFileToTop: (id: string) => void;
  moveFileToBottom: (id: string) => void;
  clearFiles: () => void;
  mergePDFs: () => Promise<void>;
  cancelMerge: () => void;
}

const PDFContext = createContext<PDFContextValue | null>(null);

async function describeMergeFile(file: File, type: "pdf" | "image" | "text"): Promise<{ pageCount: number; thumbnailUrl: string | null }> {
  if (type === "image") return { pageCount: 1, thumbnailUrl: URL.createObjectURL(file) };
  if (type === "text") return { pageCount: 1, thumbnailUrl: textThumbnail() };
  try {
    return await readPdfPreview(file);
  } catch {
    return { pageCount: 0, thumbnailUrl: null };
  }
}

function textThumbnail(): string | null {
  const canvas = document.createElement("canvas");
  canvas.width = 96;
  canvas.height = 136;
  const context = canvas.getContext("2d");
  if (!context) return null;
  context.fillStyle = "#f8f9fa";
  context.fillRect(0, 0, 96, 136);
  context.strokeStyle = "#dee2e6";
  context.strokeRect(0, 0, 96, 136);
  context.fillStyle = "#495057";
  context.font = "bold 16px Arial";
  context.textAlign = "center";
  context.textBaseline = "middle";
  context.fillText("TXT", 48, 68);
  return canvas.toDataURL("image/png");
}

async function mergePdfFiles(
  files: PDFFileInfo[],
  dispatch: React.Dispatch<PDFAction>,
  clearFiles: () => void,
  abortRef: React.RefObject<boolean>,
): Promise<void> {
  dispatch({
    type: "SET_MERGE_PROGRESS",
    payload: { status: "merging", progress: 30, message: "Merging PDFs..." },
  });
  try {
    const data = await mergeWithQpdf(files.map((file) => file.file));
    if (abortRef.current) {
      dispatch({ type: "SET_MERGE_PROGRESS", payload: initialState.mergeProgress });
      return;
    }
    downloadBlob(data, generateMergedFilename());
    dispatch({
      type: "SET_MERGE_PROGRESS",
      payload: { status: "complete", progress: 100, message: "Download starting..." },
    });
    window.setTimeout(() => {
      clearFiles();
      dispatch({ type: "SET_MERGE_PROGRESS", payload: initialState.mergeProgress });
    }, 3000);
  } catch (error) {
    dispatch({
      type: "SET_MERGE_PROGRESS",
      payload: {
        status: "error",
        progress: 0,
        message: error instanceof Error ? error.message : "Failed to merge PDFs",
      },
    });
  }
}

// Provider component
export function PDFProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(pdfReducer, initialState);
  const workerRef = useRef<Worker | null>(null);
  const mergeAbortRef = useRef(false);

  // Initialize worker
  useEffect(() => {
    try {
      console.log("Initializing PDF Worker...");
      workerRef.current = new PDFWorker();

      workerRef.current.onerror = (e) => {
        console.error("Worker error:", e);
      };
    } catch (error) {
      console.error("Failed to initialize PDF worker:", error);
      dispatch({
        type: "SET_ERROR",
        payload: "Failed to initialize PDF service. Please refresh.",
      });
    }

    return () => {
      workerRef.current?.terminate();
    };
  }, []);

  const addFiles = useCallback(async (files: File[]) => {
    const validFiles = files.filter(isMergeableFile);
    if (validFiles.length === 0) {
      dispatch({ type: "SET_ERROR", payload: "Please select valid PDF files" });
      return;
    }

    const newFiles: PDFFileInfo[] = validFiles.map((file) => ({
      id: generateId(),
      file,
      name: file.name,
      size: file.size,
      pageCount: 0,
      thumbnailUrl: null,
      isLoading: true,
      error: null,
      arrayBuffer: null,
      type: getFileCategory(file) as "pdf" | "image" | "text",
    }));
    dispatch({ type: "ADD_FILES", payload: newFiles });

    for (const fileInfo of newFiles) {
      await yieldToMain();
      try {
        const described = await describeMergeFile(fileInfo.file, fileInfo.type ?? "pdf");
        dispatch({
          type: "UPDATE_FILE",
          payload: {
            id: fileInfo.id,
            updates: {
              pageCount: described.pageCount,
              thumbnailUrl: described.thumbnailUrl,
              isLoading: false,
              arrayBuffer: null,
              error: described.pageCount === 0 ? "Failed to read PDF" : null,
            },
          },
        });
      } catch (error) {
        dispatch({
          type: "UPDATE_FILE",
          payload: {
            id: fileInfo.id,
            updates: {
              isLoading: false,
              error: error instanceof Error ? error.message : "Failed to process file",
            },
          },
        });
      }
    }
  }, []);

  // Remove file
  const removeFile = useCallback(
    (id: string) => {
      const file = state.files.find((f) => f.id === id);
      if (file?.thumbnailUrl) {
        URL.revokeObjectURL(file.thumbnailUrl);
      }
      dispatch({ type: "REMOVE_FILE", payload: id });
    },
    [state.files],
  );

  // Reorder files
  const reorderFiles = useCallback((files: PDFFileInfo[]) => {
    dispatch({ type: "REORDER_FILES", payload: files });
  }, []);

  // Move file by index
  const moveFile = useCallback((fromIndex: number, toIndex: number) => {
    dispatch({ type: "MOVE_FILE", payload: { fromIndex, toIndex } });
  }, []);

  // Move file to top
  const moveFileToTop = useCallback(
    (id: string) => {
      const index = state.files.findIndex((f) => f.id === id);
      if (index > 0) {
        dispatch({
          type: "MOVE_FILE",
          payload: { fromIndex: index, toIndex: 0 },
        });
      }
    },
    [state.files],
  );

  // Move file to bottom
  const moveFileToBottom = useCallback(
    (id: string) => {
      const index = state.files.findIndex((f) => f.id === id);
      if (index >= 0 && index < state.files.length - 1) {
        dispatch({
          type: "MOVE_FILE",
          payload: { fromIndex: index, toIndex: state.files.length - 1 },
        });
      }
    },
    [state.files],
  );

  // Clear all files
  const clearFiles = useCallback(() => {
    state.files.forEach((file) => {
      if (file.thumbnailUrl) {
        URL.revokeObjectURL(file.thumbnailUrl);
      }
    });
    dispatch({ type: "CLEAR_FILES" });
  }, [state.files]);

  // Merge PDFs
  const mergePDFs = useCallback(async () => {
    if (state.files.length === 0) {
      dispatch({ type: "SET_ERROR", payload: "No files to merge" });
      return;
    }

    if (!workerRef.current) {
      dispatch({
        type: "SET_ERROR",
        payload: "Worker not available. Please refresh.",
      });
      return;
    }

    mergeAbortRef.current = false;
    if (state.files.every((file) => (file.type ?? "pdf") === "pdf")) {
      await mergePdfFiles(state.files, dispatch, clearFiles, mergeAbortRef);
      return;
    }
    dispatch({
      type: "SET_MERGE_PROGRESS",
      payload: {
        status: "loading",
        progress: 10,
        message: "Preparing files...",
      },
    });

    // Prepare files for worker
    const filesToMerge = await Promise.all(
      state.files.map(async (file) => {
        const buffer =
          file.arrayBuffer || (await readFileAsArrayBuffer(file.file));
        console.log(
          `Preparing "${file.name}" for merge. Size: ${buffer.byteLength} bytes`,
        );
        return {
          id: file.id,
          buffer: buffer.slice(0),
          name: file.name,
          type: file.type,
        };
      }),
    );

    if (mergeAbortRef.current) {
      dispatch({
        type: "SET_MERGE_PROGRESS",
        payload: initialState.mergeProgress,
      });
      return;
    }

    dispatch({
      type: "SET_MERGE_PROGRESS",
      payload: {
        status: "merging",
        progress: 30,
        message: "Merging PDFs... This may take a moment.",
      },
    });

    return new Promise<void>((resolve) => {
      const id = generateId();
      let timeoutId: ReturnType<typeof setTimeout>;

      const handler = (event: MessageEvent) => {
        if (event.data.id === id) {
          clearTimeout(timeoutId);
          workerRef.current?.removeEventListener("message", handler);

          if (mergeAbortRef.current) {
            dispatch({
              type: "SET_MERGE_PROGRESS",
              payload: initialState.mergeProgress,
            });
            resolve();
            return;
          }

          const { result } = event.data;
          if (result.success && result.data) {
            dispatch({
              type: "SET_MERGE_PROGRESS",
              payload: {
                status: "complete",
                progress: 100,
                message: "Download starting...",
              },
            });

            // Trigger download
            const filename = generateMergedFilename();
            downloadBlob(result.data, filename);

            // Clear files and reset after download
            setTimeout(() => {
              clearFiles();
              dispatch({
                type: "SET_MERGE_PROGRESS",
                payload: initialState.mergeProgress,
              });
            }, 3000);
          } else {
            dispatch({
              type: "SET_MERGE_PROGRESS",
              payload: {
                status: "error",
                progress: 0,
                message: result.error || "Failed to merge PDFs",
              },
            });
          }
          resolve();
        }
      };

      workerRef.current!.addEventListener("message", handler);

      // Transfer buffers to worker
      const transferables = filesToMerge.map((f) => f.buffer);
      workerRef.current!.postMessage(
        { type: "merge", payload: { files: filesToMerge }, id },
        transferables,
      );

      // Timeout after 60 seconds
      timeoutId = setTimeout(() => {
        workerRef.current?.removeEventListener("message", handler);
        dispatch({
          type: "SET_MERGE_PROGRESS",
          payload: {
            status: "error",
            progress: 0,
            message: "Merge operation timed out. Please try with fewer files.",
          },
        });
        resolve();
      }, 60000);
    });
  }, [state.files, clearFiles]);

  // Cancel merge
  const cancelMerge = useCallback(() => {
    mergeAbortRef.current = true;
    dispatch({
      type: "SET_MERGE_PROGRESS",
      payload: initialState.mergeProgress,
    });
  }, []);

  const value: PDFContextValue = {
    ...state,
    addFiles,
    removeFile,
    reorderFiles,
    moveFile,
    moveFileToTop,
    moveFileToBottom,
    clearFiles,
    mergePDFs,
    cancelMerge,
  };

  return <PDFContext.Provider value={value}>{children}</PDFContext.Provider>;
}

// Custom hook
export function usePDF() {
  const context = useContext(PDFContext);
  if (!context) {
    throw new Error("usePDF must be used within a PDFProvider");
  }
  return context;
}
