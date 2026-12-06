import { Box, Heading, Text, VStack, Container } from '@chakra-ui/react';
import { ImageDropZone, ImageFileList, ImageQualityChoice, ConvertButton } from '../components';
import { MotionBox, FeatureGrid, RelatedTools } from '../../../components';
import { ImageToPDFProvider } from '../../../context/ImageToPDFContext';

// ---------------------------------------------------------------------------
// Static data
// ---------------------------------------------------------------------------

const FEATURES = [
    {
        emoji: '🖼️',
        bg: 'purple.100',
        title: 'All Formats Supported',
        description:
            'Supports JPG, PNG, WebP, GIF, BMP, HEIC (iPhone), HEIF, TIFF, AVIF, SVG and more. Convert any image to PDF instantly.',
    },
    {
        emoji: '🔀',
        bg: 'blue.100',
        title: 'Easy Reordering',
        description:
            'Drag and drop to arrange images in your preferred order before converting.',
    },
    {
        emoji: '🔒',
        bg: 'green.100',
        title: '100% Private',
        description:
            'All conversion happens in your browser. Your images are never uploaded to any server.',
    },
] as const;

const RELATED_TOOLS = [
    {
        label: 'JSON to Anything',
        description: 'Convert JSON to YAML, TOML, CSV, XML and more.',
        href: 'https://pratiksinghlad.github.io/json-to-anything/',
        emoji: '🔄',
        color: '#6366f1',
    },
] as const;

// ---------------------------------------------------------------------------
// Sub-components
// ---------------------------------------------------------------------------

// ---------------------------------------------------------------------------
// Page content
// ---------------------------------------------------------------------------

function ImageToPDFPageContent() {
    return (
        <Box minH="100vh" bg="white">
            {/* Hero Section */}
            <Box bg="linear-gradient(180deg, #f3e8ff 0%, #ffffff 100%)" py={{ base: 8, md: 16 }}>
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
                                Images to PDF
                            </Heading>
                            <Text
                                fontSize={{ base: 'md', md: 'lg' }}
                                color="gray.600"
                                mt={3}
                                maxW="600px"
                                mx="auto"
                            >
                                Convert any image — JPG, PNG, HEIC, TIFF, AVIF and more — to a
                                single PDF in seconds. Drag to reorder pages.{' '}
                                <Text as="span" color="purple.600" fontWeight="600">
                                    100% free and private
                                </Text>{' '}
                                — your files never leave your browser.
                            </Text>
                        </MotionBox>

                        {/* Drop Zone */}
                        <Box w="100%" maxW="600px">
                            <ImageDropZone />
                        </Box>
                    </VStack>
                </Container>
            </Box>

            {/* File List + Convert Button */}
            <Container maxW="800px" px={{ base: 4, md: 6 }} py={{ base: 6, md: 10 }}>
                <VStack gap={{ base: 6, md: 10 }} align="stretch">
                    <ImageFileList />
                    <ImageQualityChoice />
                    <ConvertButton />
                </VStack>
            </Container>

                        <FeatureGrid title="Why Choose Our Image to PDF Converter?" features={FEATURES} />
            <RelatedTools tools={RELATED_TOOLS} />
        </Box>
    );
}

// ---------------------------------------------------------------------------
// Exported page (with provider wrapper)
// ---------------------------------------------------------------------------

export function ImageToPDFPage() {
    return (
        <ImageToPDFProvider>
            <ImageToPDFPageContent />
        </ImageToPDFProvider>
    );
}
