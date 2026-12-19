import { IconButton } from "@chakra-ui/react";
import { PanelLeft, PanelLeftClose } from "lucide-react";
import type { ReactElement, Ref } from "react";
import {
  HIDE_SIDEBAR_LABEL,
  NAV_ICON_SIZE,
  SHOW_SIDEBAR_LABEL,
  SIDEBAR_CONTROL_SIZE,
  SIDEBAR_PANEL_ID,
} from "./constants";

interface SidebarToggleProps {
  isOpen: boolean;
  onToggle: () => void;
  buttonRef?: Ref<HTMLButtonElement>;
}

export function SidebarToggle({
  isOpen,
  onToggle,
  buttonRef,
}: SidebarToggleProps): ReactElement {
  const label = isOpen ? HIDE_SIDEBAR_LABEL : SHOW_SIDEBAR_LABEL;
  const Icon = isOpen ? PanelLeftClose : PanelLeft;

  return (
    <IconButton
      ref={buttonRef}
      type="button"
      aria-label={label}
      aria-expanded={isOpen}
      aria-controls={SIDEBAR_PANEL_ID}
      onClick={onToggle}
      variant="ghost"
      flexShrink={0}
      minW={SIDEBAR_CONTROL_SIZE}
      h={SIDEBAR_CONTROL_SIZE}
      p="0"
      borderWidth="1px"
      borderColor="gray.200"
      borderRadius="lg"
      bg="white"
      color="gray.700"
      _hover={{ bg: "gray.100" }}
      _focusVisible={{
        outline: "2px solid",
        outlineColor: "brand.500",
        outlineOffset: "2px",
      }}
    >
      <Icon size={NAV_ICON_SIZE} />
    </IconButton>
  );
}
