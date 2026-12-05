import type { CompressionLevel, CompressionProfile } from '../types/compress';

export const MIN_CUSTOM_DPI = 72;
export const MAX_CUSTOM_DPI = 500;
const DEFAULT_CUSTOM_DPI = 200;

export const COMPRESSION_PROFILES: Record<CompressionLevel, CompressionProfile> = {
    best: {
        name: 'Best',
        level: 'best',
        description: 'Best quality, 200 DPI images',
        gsSettings: '/ebook',
        dpi: 200,
        canvasScale: 1.5,
        canvasQuality: 0.75,
    },
    basic: {
        name: 'Advance',
        level: 'basic',
        description: 'Smallest file size, 90 DPI images',
        gsSettings: '/screen',
        dpi: 90,
        canvasScale: 1.0,
        canvasQuality: 0.6,
    },
    custom: {
        name: 'Custom',
        level: 'custom',
        description: 'Custom DPI (72–500)',
        gsSettings: '/ebook',
        dpi: DEFAULT_CUSTOM_DPI,
        canvasScale: DEFAULT_CUSTOM_DPI / 72,
        canvasQuality: 0.75,
    },
};

export function clampCustomDpi(value: number | undefined, fallback = DEFAULT_CUSTOM_DPI): number {
    if (value === undefined || !Number.isFinite(value)) return fallback;
    return Math.min(MAX_CUSTOM_DPI, Math.max(MIN_CUSTOM_DPI, Math.round(value)));
}

function resolveDpi(level: CompressionLevel, customDpi: number | undefined): number {
    const profile = COMPRESSION_PROFILES[level];
    if (level !== 'custom') return profile.dpi;
    return clampCustomDpi(customDpi, profile.dpi);
}

function gsSettingsFor(level: CompressionLevel, dpi: number): CompressionProfile['gsSettings'] {
    if (level !== 'custom') return COMPRESSION_PROFILES[level].gsSettings;
    if (dpi >= 300) return '/prepress';
    if (dpi >= 150) return '/printer';
    if (dpi >= 100) return '/ebook';
    return '/screen';
}

function jpegQualityForDpi(dpi: number): number {
    if (dpi >= 300) return 0.86;
    if (dpi >= 150) return 0.75;
    if (dpi >= 100) return 0.68;
    return 0.6;
}

/**
 * Ghostscript args. Preset DPI and PDFSETTINGS stay the same.
 * Pass-through and font subsetting skip work that would not change the picture.
 */
export function getGhostscriptArgs(
    inputPath: string,
    outputPath: string,
    level: CompressionLevel,
    customDpi?: number,
): string[] {
    const dpi = resolveDpi(level, customDpi);
    return [
        '-sDEVICE=pdfwrite',
        `-dPDFSETTINGS=${gsSettingsFor(level, dpi)}`,
        '-dNOPAUSE',
        '-dBATCH',
        '-dQUIET',
        '-dDetectDuplicateImages=true',
        '-dCompressFonts=true',
        '-dSubsetFonts=true',
        '-dPassThroughJPEGImages=true',
        '-dDownsampleColorImages=true',
        '-dDownsampleGrayImages=true',
        '-dDownsampleMonoImages=true',
        `-dColorImageResolution=${dpi}`,
        `-dGrayImageResolution=${dpi}`,
        `-dMonoImageResolution=${dpi}`,
        '-dCompatibilityLevel=1.5',
        '-dAutoRotatePages=/None',
        `-sOutputFile=${outputPath}`,
        inputPath,
    ];
}

export function getCanvasFallbackConfig(level: CompressionLevel, customDpi?: number): {
    scale: number;
    quality: number;
    dpi: number;
} {
    const profile = COMPRESSION_PROFILES[level];
    if (level !== 'custom') {
        return { scale: profile.canvasScale, quality: profile.canvasQuality, dpi: profile.dpi };
    }
    const dpi = resolveDpi(level, customDpi);
    return { scale: dpi / 72, quality: jpegQualityForDpi(dpi), dpi };
}
