const HEIC_EXTENSIONS = new Set(['.heic', '.heif']);

export function isHeicFile(file: File): boolean {
    if (file.type === 'image/heic' || file.type === 'image/heif') return true;
    const extension = file.name.split('.').pop()?.toLowerCase();
    return extension ? HEIC_EXTENSIONS.has(`.${extension}`) : false;
}

export function isAcceptedImageFile(file: File): boolean {
    return file.type.startsWith('image/') || isHeicFile(file);
}

export async function imageBlob(file: File): Promise<Blob> {
    if (!isHeicFile(file)) return file;
    const heic2any = (await import('heic2any')).default;
    const converted = await heic2any({ blob: file, toType: 'image/jpeg', quality: 0.92 });
    const blob = Array.isArray(converted) ? converted[0] : converted;
    if (!blob) throw new Error('Could not read a HEIC image');
    return blob;
}
