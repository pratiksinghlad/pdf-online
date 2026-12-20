import {
  FileImage,
  HelpCircle,
  Image as ImageIcon,
  Info,
  Layers,
  Lock,
  Minimize2,
  RotateCw,
  Scissors,
  Unlock,
  type LucideIcon,
} from "lucide-react";
import type { AppRoutePath } from "../../router";
import { HOME_PATH, MERGE_PATH } from "./constants";

export interface NavItem {
  label: string;
  path: AppRoutePath;
  icon: LucideIcon;
  color: string;
}

export const TOOL_NAV_ITEMS: readonly NavItem[] = [
  { label: "Merge PDF", path: MERGE_PATH, icon: Layers, color: "red.500" },
  { label: "Image to PDF", path: "/image-to-pdf", icon: ImageIcon, color: "green.600" },
  { label: "Compress PDF", path: "/compress", icon: Minimize2, color: "blue.600" },
  { label: "Protect PDF", path: "/encrypt", icon: Lock, color: "yellow.600" },
  { label: "Unlock PDF", path: "/unlock-pdf", icon: Unlock, color: "pink.500" },
  { label: "Split PDF", path: "/split-pdf", icon: Scissors, color: "orange.500" },
  { label: "Organize PDF", path: "/organize", icon: RotateCw, color: "purple.500" },
  { label: "PDF to Image", path: "/pdf-to-image", icon: FileImage, color: "orange.600" },
];

export const RESOURCE_NAV_ITEMS: readonly NavItem[] = [
  { label: "About", path: "/about", icon: Info, color: "gray.600" },
  { label: "How It Works", path: "/how-it-works", icon: HelpCircle, color: "gray.600" },
];

export function isNavItemCurrent(pathname: string, path: AppRoutePath): boolean {
  if (path === MERGE_PATH) {
    return pathname === HOME_PATH || pathname === MERGE_PATH;
  }
  return pathname === path;
}
