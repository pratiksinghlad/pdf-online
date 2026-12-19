import { useEffect, useRef } from "react";
import type { RefObject } from "react";
import { ESCAPE_KEY, TAB_KEY } from "./constants";

const FOCUSABLE_SELECTOR = [
  "a[href]",
  "button:not([disabled])",
  "input:not([disabled])",
  "select:not([disabled])",
  "textarea:not([disabled])",
  "[tabindex]:not([tabindex='-1'])",
].join(", ");

function focusableNodes(container: HTMLElement): HTMLElement[] {
  return [...container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)];
}

function trapTab(event: KeyboardEvent, container: HTMLElement): void {
  if (event.key !== TAB_KEY) return;
  const nodes = focusableNodes(container);
  const first = nodes[0];
  const last = nodes.at(-1);
  if (!first || !last) return;

  const active = document.activeElement;
  const movingBackward = event.shiftKey && active === first;
  const movingForward = !event.shiftKey && active === last;
  if (!movingBackward && !movingForward) return;

  event.preventDefault();
  const next = movingBackward ? last : first;
  next.focus();
}

export function useFocusTrap(
  active: boolean,
  containerRef: RefObject<HTMLElement | null>,
): void {
  useEffect(() => {
    if (!active) return undefined;
    const container = containerRef.current;
    if (!container) return undefined;

    const onKeyDown = (event: KeyboardEvent) => trapTab(event, container);
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [active, containerRef]);
}

export function useEscapeToClose(active: boolean, onClose: () => void): void {
  useEffect(() => {
    if (!active) return undefined;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== ESCAPE_KEY) return;
      onClose();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [active, onClose]);
}

export function useBodyScrollLock(locked: boolean): void {
  useEffect(() => {
    if (!locked) return undefined;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [locked]);
}

interface SidebarFocusOptions {
  isOpen: boolean;
  showButtonRef: RefObject<HTMLButtonElement | null>;
  hideButtonRef: RefObject<HTMLButtonElement | null>;
}

export function useSidebarFocus(options: SidebarFocusOptions): void {
  const { isOpen, showButtonRef, hideButtonRef } = options;
  const previousOpen = useRef(isOpen);

  useEffect(() => {
    if (previousOpen.current === isOpen) return;
    previousOpen.current = isOpen;
    const target = isOpen ? hideButtonRef.current : showButtonRef.current;
    target?.focus();
  }, [isOpen, hideButtonRef, showButtonRef]);
}
