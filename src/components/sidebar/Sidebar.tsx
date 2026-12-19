import { Box } from "@chakra-ui/react";
import type { MouseEvent, ReactElement, Ref, RefObject } from "react";
import {
  PRIMARY_NAV_LABEL,
  SIDEBAR_MOTION,
  SIDEBAR_PREFERRED_WIDTH,
  SIDEBAR_WIDTH,
} from "./constants";
import { SidebarPanel } from "./SidebarPanel";

interface SidebarProps {
  isOpen: boolean;
  isDocked: boolean;
  onToggle: () => void;
  onClose: () => void;
  panelRef: RefObject<HTMLDivElement | null>;
  toggleRef: Ref<HTMLButtonElement>;
}

interface DockedSidebarProps {
  isOpen: boolean;
  onToggle: () => void;
  toggleRef: Ref<HTMLButtonElement>;
}

interface MobileDrawerProps {
  onClose: () => void;
  onToggle: () => void;
  panelRef: RefObject<HTMLDivElement | null>;
  toggleRef: Ref<HTMLButtonElement>;
}

export function Sidebar(props: SidebarProps): ReactElement | null {
  if (props.isDocked) {
    return (
      <DockedSidebar
        isOpen={props.isOpen}
        onToggle={props.onToggle}
        toggleRef={props.toggleRef}
      />
    );
  }
  if (!props.isOpen) return null;
  return (
    <MobileDrawer
      onClose={props.onClose}
      onToggle={props.onToggle}
      panelRef={props.panelRef}
      toggleRef={props.toggleRef}
    />
  );
}

function DockedSidebar({ isOpen, onToggle, toggleRef }: DockedSidebarProps): ReactElement {
  return (
    <Box
      className="app-sidebar-sheet"
      aria-hidden={isOpen ? undefined : true}
      inert={isOpen ? undefined : true}
      position="sticky"
      top="0"
      alignSelf="flex-start"
      zIndex="docked"
      h="100dvh"
      w={isOpen ? SIDEBAR_PREFERRED_WIDTH : "0"}
      flexShrink={0}
      overflow="hidden"
      visibility={isOpen ? "visible" : "hidden"}
      pointerEvents={isOpen ? "auto" : "none"}
      bg="gray.50"
      borderInlineEndWidth={isOpen ? "1px" : "0"}
      borderColor="gray.200"
      transition={`width ${SIDEBAR_MOTION}`}
    >
      <Box w={SIDEBAR_PREFERRED_WIDTH} h="100%">
        <SidebarPanel onToggle={onToggle} toggleRef={toggleRef} />
      </Box>
    </Box>
  );
}

function MobileDrawer({
  onClose,
  onToggle,
  panelRef,
  toggleRef,
}: MobileDrawerProps): ReactElement {
  return (
    <Box
      ref={panelRef}
      role="dialog"
      aria-modal="true"
      aria-label={PRIMARY_NAV_LABEL}
      position="fixed"
      inset="0"
      zIndex="modal"
      bg="blackAlpha.600"
      onClick={onClose}
    >
      <Box
        className="app-sidebar-sheet app-sidebar-drawer"
        position="absolute"
        top="0"
        insetStart="0"
        h="100dvh"
        w={SIDEBAR_WIDTH}
        overflow="hidden"
        bg="gray.50"
        borderInlineEndWidth="1px"
        borderColor="gray.200"
        shadow="lg"
        onClick={keepSheetOpen}
      >
        <SidebarPanel onToggle={onToggle} toggleRef={toggleRef} />
      </Box>
    </Box>
  );
}

function keepSheetOpen(event: MouseEvent<HTMLDivElement>): void {
  event.stopPropagation();
}
