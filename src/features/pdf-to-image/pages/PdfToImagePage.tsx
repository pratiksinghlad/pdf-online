import { Box, Heading, Text, VStack, Container, HStack, Badge } from '@chakra-ui/react';
import { PdfToImageDropZone, PdfToImageOptions, PagePreviewGrid, ExportActions } from '../components';
import { PdfToImageProvider, usePdfToImage } from '../context/PdfToImageContext';
import { MotionBox, FeatureGrid, RelatedTools } from '../../../components';

// ---------------------------------------------------------------------------
// Static data
// ---------------------------------------------------------------------------

const FEATURES = [
    {
        emoji: '🖼️',
        bg: 'orange.100',
        title: 'High-Quality Export',
        description:
            'Render PDF pages at up to 3× resolution for crystal-clear images. Choose between PNG (lossless) or JPG (compact).',
    },
    {
        emoji: '🔒',
        bg: 'green.100',
        title: '100% Private',
        description:
            'All conversion happens in your browser. Your PDF is never uploaded to any server — complete privacy guaranteed.',
    },
    {
        emoji: '⚡',
        bg: 'blue.100',
        title: 'Batch Processing',
        description:
            'Convert all pages at once, select individual pages to download, or export everything as a ZIP archive.',
    },
] as const;

const RELATED_TOOLS = [
    {
        label: 'Image to PDF',
        description: 'Convert images into a PDF document.',
        href: '/image-to-pdf',
        emoji: '📸',
        color: '#38a169',
        isInternal: true,
    },
    {
        label: 'Compress PDF',
        description: 'Reduce PDF file size while preserving quality.',
        href: '/compress',
        emoji: '📦',
        color: '#3182ce',
        isInternal: true,
    },
] as const;

// ---------------------------------------------------------------------------
// Sub-components
// ---------------------------------------------------------------------------

// ---------------------------------------------------------------------------
// File info card
// ---------------------------------------------------------------------------

function LoadedFileCard() {
    const { file, removeFile, pages } = usePdfToImage();
    if (!file || file.isLoading) return null;

    return (
        <MotionBox
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            bg="#fff5f5"
            border="1px solid"
            borderColor="#feb2b2"
            borderRadius="xl"
            p={4}
        >
            <HStack justify="space-between" align="center" gap={3} flexWrap="wrap">
                <HStack gap={3} minW={0}>
                    <Box
                        w={10}
                        h={10}
                        bg="#fed7d7"
                        borderRadius="lg"
                        display="flex"
                        alignItems="center"
                        justifyContent="center"
                        flexShrink={0}
                    >
                        <Text fontSize="lg">📄</Text>
                    </Box>
                    <Box minW={0}>
                        <Text
                            fontWeight="700"
                            color="gray.800"
                            fontSize="sm"
                            overflow="hidden"
                            textOverflow="ellipsis"
                            whiteSpace="nowrap"
                            maxW={{ base: '180px', md: '360px' }}
                        >
                            {file.name}
                        </Text>
                        <HStack gap={2} mt={0.5}>
                            <Badge colorPalette="red" fontSize="xs" borderRadius="md">
                                {file.pageCount} {file.pageCount === 1 ? 'page' : 'pages'}
                            </Badge>
                            {pages.some((p) => p.imageBlob) && (
                                <Badge colorPalette="green" fontSize="xs" borderRadius="md">
                                    {pages.filter((p) => p.imageBlob).length} rendered
                                </Badge>
                            )}
                            <Text fontSize="xs" color="gray.500">
                                {(file.size / 1024 / 1024).toFixed(2)} MB
                            </Text>
                        </HStack>
                    </Box>
                </HStack>

                <Box
                    as="button"
                    onClick={removeFile}
                    fontSize="xs"
                    color="gray.500"
                    fontWeight="600"
                    _hover={{ color: 'red.500' }}
                    style={{ transition: 'color 0.2s', background: 'none', border: 'none', cursor: 'pointer' }}
                    aria-label="Remove PDF"
                >
                    ✕ Remove
                </Box>
            </HStack>

            {file.error && (
                <Text fontSize="xs" color="red.500" mt={2}>
                    {file.error}
                </Text>
            )}
        </MotionBox>
    );
}

// ---------------------------------------------------------------------------
// Page content
// ---------------------------------------------------------------------------

function PdfToImagePageContent() {
    const { file } = usePdfToImage();

    return (
        <Box minH="100vh" bg="white">
            {/* Hero Section */}
            <Box bg="linear-gradient(180deg, #fff5f5 0%, #ffffff 100%)" py={{ base: 8, md: 16 }}>
                <Container maxW="800px" px={{ base: 4, md: 6 }}>
                    <VStack gap={{ base: 6, md: 8 }} textAlign="center">
                        <MotionBox
                            initial={{ opacity: 0, y: -20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5 }}
                        >
                            <Heading
                                as="h1"
                                fontSize={{ base: '2xl', md: '4xl', lg: '5xl' }}
                                fontWeight="800"
                                color="gray.800"
                                lineHeight="1.2"
                            >
                                PDF to Image
                            </Heading>
                            <Text
                                fontSize={{ base: 'md', md: 'lg' }}
                                color="gray.600"
                                mt={3}
                                maxW="600px"
                                mx="auto"
                            >
                                Convert PDF pages to high-quality images.{' '}
                                <Text as="span" color="red.600" fontWeight="600">
                                    100% free and private
                                </Text>{' '}
                                — your file never leaves your browser.
                            </Text>
                        </MotionBox>

                        {/* Drop Zone */}
                        <Box w="100%" maxW="600px">
                            <PdfToImageDropZone />
                        </Box>
                    </VStack>
                </Container>
            </Box>

            {/* Workspace — visible after PDF is loaded */}
            {file && (
                <Container maxW="1200px" px={{ base: 4, md: 6 }} py={{ base: 6, md: 10 }}>
                    <VStack gap={{ base: 4, md: 6 }} align="stretch">
                        <LoadedFileCard />

                        {/* Options + Export */}
                        <Box
                            display="grid"
                            gridTemplateColumns={{ base: '1fr', md: '1fr 320px' }}
                            gap={6}
                            alignItems="start"
                        >
                            <VStack gap={5} align="stretch">
                                <PagePreviewGrid />
                            </VStack>

                            <VStack gap={4} align="stretch">
                                <PdfToImageOptions />
                                <ExportActions />
                            </VStack>
                        </Box>
                    </VStack>
                </Container>
            )}

                        <FeatureGrid title="Why Convert with PDF Online?" features={FEATURES} />
            <RelatedTools tools={RELATED_TOOLS} />
        </Box>
    );
}

// ---------------------------------------------------------------------------
// Exported page (with provider wrapper)
// ---------------------------------------------------------------------------

export function PdfToImagePage() {
    return (
        <PdfToImageProvider>
            <PdfToImagePageContent />
        </PdfToImageProvider>
    );
}
