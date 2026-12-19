import { Box, Center, Spinner } from "@chakra-ui/react";
import {
  Outlet,
  createBrowserHistory,
  createHashHistory,
  createRootRoute,
  createRoute,
  createRouter,
  lazyRouteComponent,
  type RegisteredRouter,
} from "@tanstack/react-router";
import { isTauri } from "@tauri-apps/api/core";
import { Suspense, type ReactElement } from "react";

import { AppShell, Footer } from "./components";

const MergePage = lazyRouteComponent(
  () => import("./features/merge"),
  "MergePage",
);
const CompressPage = lazyRouteComponent(
  () => import("./features/compress"),
  "CompressPage",
);
const ImageToPDFPage = lazyRouteComponent(
  () => import("./features/image-to-pdf"),
  "ImageToPDFPage",
);
const EncryptPage = lazyRouteComponent(
  () => import("./features/encrypt"),
  "EncryptPage",
);
const UnlockPage = lazyRouteComponent(
  () => import("./features/unlock"),
  "UnlockPage",
);
const SplitPDFPage = lazyRouteComponent(
  () => import("./features/split"),
  "SplitPDFPage",
);
const OrganizePage = lazyRouteComponent(
  () => import("./features/organize"),
  "OrganizePage",
);
const PdfToImagePage = lazyRouteComponent(
  () => import("./features/pdf-to-image"),
  "PdfToImagePage",
);
const AboutPage = lazyRouteComponent(
  () => import("./pages/AboutPage"),
  "AboutPage",
);
const HowItWorksPage = lazyRouteComponent(
  () => import("./pages/HowItWorksPage"),
  "HowItWorksPage",
);

function LoadingFallback(): ReactElement {
  return (
    <Center h="50vh">
      <Spinner size="xl" color="red.500" />
    </Center>
  );
}

function RootLayout(): ReactElement {
  return (
    <AppShell>
      <Box as="main" flex="1" minW="0">
        <Suspense fallback={<LoadingFallback />}>
          <Outlet />
        </Suspense>
      </Box>
      <Footer />
    </AppShell>
  );
}

const rootRoute = createRootRoute({
  component: RootLayout,
});

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: MergePage,
});

const mergeRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/merge",
  component: MergePage,
});

const compressRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/compress",
  component: CompressPage,
});

const imageToPdfRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/image-to-pdf",
  component: ImageToPDFPage,
});

const encryptRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/encrypt",
  component: EncryptPage,
});

const unlockPdfRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/unlock-pdf",
  component: UnlockPage,
});

const splitPdfRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/split-pdf",
  component: SplitPDFPage,
});

const organizeRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/organize",
  component: OrganizePage,
});

const pdfToImageRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/pdf-to-image",
  component: PdfToImagePage,
});

const aboutRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/about",
  component: AboutPage,
});

const howItWorksRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/how-it-works",
  component: HowItWorksPage,
});

const routeTree = rootRoute.addChildren([
  indexRoute,
  mergeRoute,
  compressRoute,
  imageToPdfRoute,
  encryptRoute,
  unlockPdfRoute,
  splitPdfRoute,
  organizeRoute,
  pdfToImageRoute,
  aboutRoute,
  howItWorksRoute,
]);

function resolveBasepath(isDesktop: boolean): string | undefined {
  // Vite sets import.meta.env.BASE_URL to './' for Tauri Desktop builds;
  // hash history handles relative desktop routing without a basepath.
  const viteBaseUrl = import.meta.env.BASE_URL;
  if (isDesktop || viteBaseUrl === "./") return undefined;
  return viteBaseUrl.replace(/\/+$/, "") || "/";
}

const isDesktop = isTauri();
const basepath = resolveBasepath(isDesktop);

export const router = createRouter({
  routeTree,
  history: isDesktop ? createHashHistory() : createBrowserHistory(),
  ...(basepath ? { basepath } : {}),
  defaultPreload: "intent",
  defaultPendingComponent: LoadingFallback,
});

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export type AppRoutePath = keyof RegisteredRouter["routesByPath"];
