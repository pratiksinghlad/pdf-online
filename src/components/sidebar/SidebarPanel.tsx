import { Box, Flex, Text, VStack } from "@chakra-ui/react";
import { ExternalLink } from "lucide-react";
import type { ReactElement, Ref } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import { GITHUB_REPO_URL } from "../../utils/constants";
import {
  HOME_PATH,
  NAV_ICON_SIZE,
  NAV_ROW_MIN_HEIGHT,
  PRIMARY_NAV_LABEL,
  SIDEBAR_PANEL_ID,
} from "./constants";
import { isNavItemCurrent, RESOURCE_NAV_ITEMS, TOOL_NAV_ITEMS, type NavItem } from "./navigation";
import { SidebarToggle } from "./SidebarToggle";

const focusRing = {
  outline: "2px solid",
  outlineColor: "brand.500",
  outlineOffset: "2px",
} as const;

interface SidebarPanelProps {
  onToggle: () => void;
  toggleRef: Ref<HTMLButtonElement>;
}

export function SidebarPanel({ onToggle, toggleRef }: SidebarPanelProps): ReactElement {
  return (
    <Flex
      as="nav"
      id={SIDEBAR_PANEL_ID}
      aria-label={PRIMARY_NAV_LABEL}
      direction="column"
      h="100%"
      px="2"
      py="3"
      gap="3"
    >
      <SidebarHeader onToggle={onToggle} toggleRef={toggleRef} />
      <Box flex="1" minH="0" overflowY="auto">
        <VStack align="stretch" gap="4">
          <SidebarSection title="Tools" items={TOOL_NAV_ITEMS} />
          <SidebarSection title="Resources" items={RESOURCE_NAV_ITEMS} />
        </VStack>
      </Box>
      <SidebarGitHub />
    </Flex>
  );
}

function SidebarHeader({ onToggle, toggleRef }: SidebarPanelProps): ReactElement {
  return (
    <Flex align="center" gap="1">
      <SidebarBrand />
      <SidebarToggle isOpen onToggle={onToggle} buttonRef={toggleRef} />
    </Flex>
  );
}

function SidebarBrand(): ReactElement {
  return (
    <Flex
      asChild
      align="center"
      gap="2"
      flex="1"
      minW="0"
      minH={NAV_ROW_MIN_HEIGHT}
      px="1"
      borderRadius="lg"
      color="gray.800"
      textDecoration="none"
      _hover={{ textDecoration: "none" }}
      _focusVisible={focusRing}
    >
      <Link to={HOME_PATH} aria-label="PDF online, home">
        <BrandMark />
        <Text
          as="span"
          overflow="hidden"
          textOverflow="ellipsis"
          whiteSpace="nowrap"
          fontSize="sm"
          fontWeight="800"
          color="gray.800"
        >
          PDF online
        </Text>
      </Link>
    </Flex>
  );
}

function BrandMark(): ReactElement {
  return (
    <Flex
      align="center"
      justify="center"
      boxSize="1.75rem"
      flexShrink={0}
      borderRadius="md"
      bg="brand.500"
      color="white"
      fontSize="sm"
      fontWeight="800"
      aria-hidden="true"
    >
      P
    </Flex>
  );
}

function SidebarSection({
  title,
  items,
}: {
  title: string;
  items: readonly NavItem[];
}): ReactElement {
  return (
    <Box>
      <Text px="2" mb="1" fontSize="xs" fontWeight="700" color="gray.600" textTransform="uppercase">
        {title}
      </Text>
      <Box as="ul" m="0" p="0" listStyleType="none" display="flex" flexDirection="column" gap="1">
        {items.map((item) => (
          <Box as="li" key={item.path}>
            <SidebarLink item={item} />
          </Box>
        ))}
      </Box>
    </Box>
  );
}

function SidebarLink({ item }: { item: NavItem }): ReactElement {
  const pathname = useLocation({ select: (location) => location.pathname });
  const current = isNavItemCurrent(pathname, item.path);
  const Icon = item.icon;

  return (
    <Flex
      asChild
      align="center"
      gap="2"
      minH={NAV_ROW_MIN_HEIGHT}
      px="2"
      borderRadius="lg"
      borderInlineStartWidth="2px"
      borderInlineStartColor={current ? "brand.600" : "transparent"}
      bg={current ? "brand.50" : "transparent"}
      color={current ? "brand.800" : "gray.700"}
      fontSize="sm"
      fontWeight={current ? "700" : "500"}
      textDecoration="none"
      _hover={{ bg: current ? "brand.50" : "gray.100", textDecoration: "none" }}
      _focusVisible={focusRing}
    >
      <Link to={item.path} aria-current={current ? "page" : undefined}>
        <Box as="span" color={item.color} display="inline-flex" flexShrink={0} aria-hidden="true">
          <Icon size={NAV_ICON_SIZE} />
        </Box>
        <Text as="span" overflow="hidden" textOverflow="ellipsis" whiteSpace="nowrap">
          {item.label}
        </Text>
      </Link>
    </Flex>
  );
}

function SidebarGitHub(): ReactElement {
  return (
    <Flex
      asChild
      align="center"
      gap="2"
      minH={NAV_ROW_MIN_HEIGHT}
      px="2"
      borderRadius="lg"
      color="gray.700"
      fontSize="sm"
      fontWeight="600"
      textDecoration="none"
      _hover={{ bg: "gray.100", textDecoration: "none" }}
      _focusVisible={focusRing}
    >
      <a href={GITHUB_REPO_URL} target="_blank" rel="noopener noreferrer">
        <Box as="span" display="inline-flex" aria-hidden="true">
          <ExternalLink size={NAV_ICON_SIZE} />
        </Box>
        GitHub
      </a>
    </Flex>
  );
}
