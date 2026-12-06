import { Button, Flex, Text } from '@chakra-ui/react';
import { useId, type JSX } from 'react';
import { useImageToPDF } from '../../../context/ImageToPDFContext';
import type { ImageOutputMode } from '../../../types/image';

const MODES: { id: ImageOutputMode; label: string }[] = [
    { id: 'original', label: 'Original' },
    { id: 'compressed', label: 'Compress' },
];

export function ImageQualityChoice(): JSX.Element {
    const { options, setOptions, convertProgress } = useImageToPDF();
    const labelId = useId();
    const busy = convertProgress.status === 'loading' || convertProgress.status === 'converting';
    const detail = options.outputMode === 'original'
        ? 'Full photo quality. JPEG and PNG stay as they are.'
        : 'Smaller PDF. Photos are resized and saved as JPEG.';

    return (
        <fieldset disabled={busy} style={{ border: 'none', margin: 0, padding: 0, minInlineSize: 0 }}>
            <Text as="legend" id={labelId} fontWeight="700" fontSize="sm" color="gray.700" mb={2}>
                Image quality
            </Text>
            <Flex role="group" aria-labelledby={labelId} gap={2}>
                {MODES.map((mode) => (
                    <ModeButton
                        key={mode.id}
                        label={mode.label}
                        selected={options.outputMode === mode.id}
                        onSelect={() => setOptions({ outputMode: mode.id })}
                    />
                ))}
            </Flex>
            <Text fontSize="sm" color="gray.500" mt={2} aria-live="polite">
                {detail}
            </Text>
        </fieldset>
    );
}

function ModeButton({ label, selected, onSelect }: { label: string; selected: boolean; onSelect: () => void }): JSX.Element {
    return (
        <Button
            type="button"
            flex="1"
            h="44px"
            borderRadius="lg"
            aria-pressed={selected}
            onClick={onSelect}
            bg={selected ? 'purple.600' : 'white'}
            color={selected ? 'white' : 'gray.700'}
            border="1px solid"
            borderColor={selected ? 'purple.600' : 'gray.400'}
            _hover={{ bg: selected ? 'purple.700' : 'purple.50' }}
        >
            {label}
        </Button>
    );
}
