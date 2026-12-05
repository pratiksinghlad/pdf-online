import { Box, Heading, Text, VStack, Container } from "@chakra-ui/react";
import { DropZone, FileList, MergeButton } from "../components";
import { MotionBox, FeatureGrid } from "../../../components";
import { PDFProvider } from "../../../context/PDFContext";
const MERGE_FEATURES = [
  {
    emoji: "🔒",
    bg: "green.100",
    title: "100% Private",
    description:
      "All processing happens in your browser. Your files are never uploaded to any server.",
  },
  {
    emoji: "⚡",
    bg: "blue.100",
    title: "Lightning Fast",
    description:
      "Uses Web Workers for background processing. No upload waiting time.",
  },
  {
    emoji: "✨",
    bg: "purple.100",
    title: "Simple to Use",
    description:
      "Drag, drop, reorder, and merge. Works on desktop and mobile devices.",
  },
] as const;

export function MergePageContent() {
  return (
    <Box minH="100vh" bg="white">
      {/* Hero Section */}
      <Box
        bg="linear-gradient(180deg, #fff5f5 0%, #ffffff 100%)"
        py={{ base: 8, md: 16 }}
      >
        <Container maxW="800px" px={{ base: 4, md: 6 }}>
          <VStack gap={{ base: 6, md: 8 }} textAlign="center">
            <MotionBox
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <Heading
                as="h1"
                fontSize={{ base: "2xl", md: "4xl", lg: "5xl" }}
                fontWeight="800"
                color="gray.800"
                lineHeight="1.2"
              >
                Merge PDFs, Images & Text
              </Heading>
              <Text
                fontSize={{ base: "md", md: "lg" }}
                color="gray.600"
                mt={3}
                maxW="600px"
                mx="auto"
              >
                Combine PDFs, Images, and Text files in the order you want with
                the easiest document merger available.
                <Text as="span" color="green.600" fontWeight="600">
                  {" "}
                  100% free and private
                </Text>
                — your files never leave your browser.
              </Text>
            </MotionBox>

            {/* Drop Zone */}
            <Box w="100%" maxW="600px">
              <DropZone />
            </Box>
          </VStack>
        </Container>
      </Box>

      {/* File List Section */}
      <Container maxW="800px" px={{ base: 4, md: 6 }} py={{ base: 6, md: 10 }}>
        <VStack gap={{ base: 6, md: 10 }} align="stretch">
          <FileList />
          <MergeButton />
        </VStack>
      </Container>

      <FeatureGrid title="Why Choose PDF online?" features={MERGE_FEATURES} />

    </Box>
  );
}

export function MergePage() {
    return (
        <PDFProvider>
            <MergePageContent />
        </PDFProvider>
    );
}
