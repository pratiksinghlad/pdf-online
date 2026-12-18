import { Box } from "@chakra-ui/react";
import { useRef } from "react";
import type { ReactElement, ReactNode } from "react";
import { CONTENT_CLEARANCE, TOGGLE_OFFSET } from "./constants";
import { Sidebar } from "./Sidebar";
import { SidebarToggle } from "./SidebarToggle";
import {
  useBodyScrollLock,
  useEscapeToClose,
  useFocusTrap,
  useSidebarFocus,
} from "./useSidebarEffects";
import { useSidebarState } from "./useSidebarState";

interface AppShellProps {
  children: ReactNode;
}

export function AppShell({ children }: AppShellProps): ReactElement {
  const sidebar = useSidebarState();
  const isModal = sidebar.isOpen && !sidebar.isDocked;
  const panelRef = useRef<HTMLDivElement>(null);
  const showButtonRef = useRef<HTMLButtonElement>(null);
  const hideButtonRef = useRef<HTMLButtonElement>(null);

  useFocusTrap(isModal, panelRef);
  useEscapeToClose(isModal, sidebar.close);
  useBodyScrollLock(isModal);
  useSidebarFocus({
    isOpen: sidebar.isOpen,
    showButtonRef,
    hideButtonRef,
  });

  return (
    <Box minH="100dvh" display="flex" bg="white">
      <Sidebar
        isOpen={sidebar.isOpen}
        isDocked={sidebar.isDocked}
        onToggle={sidebar.toggle}
        onClose={sidebar.close}
        panelRef={panelRef}
        toggleRef={hideButtonRef}
      />
      <ShellColumn isModal={isModal} reserveToggleSpace={!sidebar.isDocked || !sidebar.isOpen}>
        {sidebar.isOpen ? null : (
          <Box position="absolute" top={TOGGLE_OFFSET} insetStart={TOGGLE_OFFSET} zIndex="sticky">
            <SidebarToggle
              isOpen={false}
              onToggle={sidebar.toggle}
              buttonRef={showButtonRef}
            />
          </Box>
        )}
        {children}
      </ShellColumn>
    </Box>
  );
}

interface ShellColumnProps {
  isModal: boolean;
  reserveToggleSpace: boolean;
  children: ReactNode;
}

function ShellColumn({ isModal, reserveToggleSpace, children }: ShellColumnProps): ReactElement {
  return (
    <Box
      position="relative"
      flex="1"
      minW="0"
      display="flex"
      flexDirection="column"
      pt={reserveToggleSpace ? CONTENT_CLEARANCE : "0"}
      inert={isModal ? true : undefined}
    >
      {children}
    </Box>
  );
}
