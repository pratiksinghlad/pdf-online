import { Box, Heading, Text, VStack, Container } from '@chakra-ui/react';
import { ImageDropZone, ImageFileList, ImageQualityChoice, ConvertButton } from '../components';
import { MotionBox } from '../../../components';
import { ImageToPDFProvider } from '../../../context/ImageToPDFContext';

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
