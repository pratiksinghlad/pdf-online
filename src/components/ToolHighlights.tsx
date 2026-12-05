import type { JSX } from 'react';
import { Box, Heading, Text, VStack, Container } from '@chakra-ui/react';
import { Link } from 'react-router-dom';
import { MotionBox } from './ui/MotionBox';

export interface FeatureHighlight {
    readonly emoji: string;
    readonly bg: string;
    readonly title: string;
    readonly description: string;
}

export interface RelatedTool {
    readonly label: string;
    readonly description: string;
    readonly href: string;
    readonly emoji: string;
    readonly color: string;
    readonly isInternal?: boolean;
}

function FeatureCard(props: { feature: FeatureHighlight; delay: number }): JSX.Element {
    const { feature, delay } = props;
    return (
        <MotionBox
            bg="white"
            p={6}
            borderRadius="xl"
            border="1px solid"
            borderColor="gray.100"
            shadow="sm"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay }}
        >
            <Box
                w={12}
                h={12}
                bg={feature.bg}
                borderRadius="xl"
                display="flex"
                alignItems="center"
                justifyContent="center"
                mb={4}
            >
                <Text fontSize="2xl">{feature.emoji}</Text>
            </Box>
            <Heading as="h3" fontSize="lg" fontWeight="600" color="gray.800" mb={2}>
                {feature.title}
            </Heading>
            <Text fontSize="sm" color="gray.600">
                {feature.description}
            </Text>
        </MotionBox>
    );
}

export function FeatureGrid(props: {
    title: string;
    features: readonly FeatureHighlight[];
}): JSX.Element {
    return (
        <Box bg="gray.50" py={{ base: 10, md: 16 }} mt={10}>
            <Container maxW="1000px" px={{ base: 4, md: 6 }}>
                <VStack gap={8}>
                    <Heading
                        as="h2"
                        fontSize={{ base: 'xl', md: '2xl' }}
                        fontWeight="700"
                        color="gray.800"
                        textAlign="center"
                    >
                        {props.title}
                    </Heading>
                    <Box
                        display="grid"
                        gridTemplateColumns={{ base: '1fr', md: 'repeat(3, 1fr)' }}
                        gap={6}
                        w="100%"
                    >
                        {props.features.map((feature, index) => (
                            <FeatureCard
                                key={feature.title}
                                feature={feature}
                                delay={(index + 1) * 0.1}
                            />
                        ))}
                    </Box>
                </VStack>
            </Container>
        </Box>
    );
}

function RelatedToolCard(props: { tool: RelatedTool; delay: number }): JSX.Element {
    const { tool, delay } = props;
    const card = (
        <MotionBox
            display="flex"
            alignItems="flex-start"
            gap={4}
            bg="white"
            p={5}
            borderRadius="xl"
            border="1px solid"
            borderColor="gray.100"
            shadow="sm"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay }}
            _hover={{ borderColor: tool.color, shadow: 'md' }}
            style={{ transition: 'all 0.2s' }}
        >
            <Box
                w={10}
                h={10}
                borderRadius="lg"
                display="flex"
                alignItems="center"
                justifyContent="center"
                fontSize="xl"
                flexShrink={0}
                style={{ background: `${tool.color}20` }}
            >
                {tool.emoji}
            </Box>
            <Box>
                <Text fontWeight="700" color="gray.800" fontSize="sm" mb={0.5}>
                    {tool.label} ↗
                </Text>
                <Text fontSize="xs" color="gray.500">
                    {tool.description}
                </Text>
            </Box>
        </MotionBox>
    );

    if (tool.isInternal) {
        return (
            <Link to={tool.href} style={{ textDecoration: 'none', display: 'block', color: 'inherit' }}>
                {card}
            </Link>
        );
    }

    return (
        <a
            href={tool.href}
            target="_blank"
            rel="noopener noreferrer"
            style={{ textDecoration: 'none', display: 'block', color: 'inherit' }}
        >
            {card}
        </a>
    );
}

export function RelatedTools(props: { tools: readonly RelatedTool[] }): JSX.Element | null {
    if (props.tools.length === 0) return null;
    return (
        <Box py={{ base: 10, md: 16 }}>
            <Container maxW="800px" px={{ base: 4, md: 6 }}>
                <VStack gap={6} align="stretch">
                    <Heading
                        as="h2"
                        fontSize={{ base: 'lg', md: 'xl' }}
                        fontWeight="700"
                        color="gray.800"
                        textAlign="center"
                    >
                        🔗 More Free Tools
                    </Heading>
                    <Text fontSize="sm" color="gray.500" textAlign="center" mt={-3}>
                        Other privacy-first utilities built by the same author.
                    </Text>
                    <Box
                        display="grid"
                        gridTemplateColumns={{ base: '1fr', md: 'repeat(2, 1fr)' }}
                        gap={4}
                    >
                        {props.tools.map((tool, index) => (
                            <RelatedToolCard key={tool.href} tool={tool} delay={index * 0.1} />
                        ))}
                    </Box>
                </VStack>
            </Container>
        </Box>
    );
}
