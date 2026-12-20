import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import { useLocation } from "@tanstack/react-router";
import {
  SIDEBAR_DOCK_MEDIA,
  SIDEBAR_OPEN_STORAGE_KEY,
  STORED_CLOSED,
  STORED_OPEN,
} from "./constants";

export interface SidebarState {
  isDocked: boolean;
  isOpen: boolean;
  toggle: () => void;
  close: () => void;
}

function subscribeToDock(onStoreChange: () => void): () => void {
  const media = window.matchMedia(SIDEBAR_DOCK_MEDIA);
  media.addEventListener("change", onStoreChange);
  return () => media.removeEventListener("change", onStoreChange);
}

function readIsDocked(): boolean {
  return window.matchMedia(SIDEBAR_DOCK_MEDIA).matches;
}

function readStoredOpen(): boolean {
  try {
    return localStorage.getItem(SIDEBAR_OPEN_STORAGE_KEY) !== STORED_CLOSED;
  } catch {
    // Private browsing can reject storage; keep the sidebar open.
    return true;
  }
}

function writeStoredOpen(isOpen: boolean): void {
  try {
    const value = isOpen ? STORED_OPEN : STORED_CLOSED;
    localStorage.setItem(SIDEBAR_OPEN_STORAGE_KEY, value);
  } catch {
    // Private browsing can reject storage; the in-memory state still updates.
  }
}

function readInitialOpen(): boolean {
  if (!readIsDocked()) return false;
  return readStoredOpen();
}

export function useIsDocked(): boolean {
  return useSyncExternalStore(subscribeToDock, readIsDocked, () => true);
}

export function useSidebarState(): SidebarState {
  const isDocked = useIsDocked();
  const pathname = useLocation({ select: (location) => location.pathname });
  const [isOpen, setIsOpen] = useState(readInitialOpen);

  useEffect(() => {
    setIsOpen(isDocked ? readStoredOpen() : false);
  }, [isDocked]);

  useEffect(() => {
    if (isDocked) return;
    setIsOpen(false);
  }, [pathname, isDocked]);

  const toggle = useCallback(() => {
    setIsOpen((current) => {
      const next = !current;
      if (isDocked) writeStoredOpen(next);
      return next;
    });
  }, [isDocked]);

  const close = useCallback(() => {
    setIsOpen(false);
    if (!isDocked) return;
    writeStoredOpen(false);
  }, [isDocked]);

  return { isDocked, isOpen, toggle, close };
}
