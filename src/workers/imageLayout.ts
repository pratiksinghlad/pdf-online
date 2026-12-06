import { displaySize, type PixelSize } from '../utils/imageSize';

export interface ImagePdfLayout {
    mode: 'original' | 'compressed';
    pageSize: 'A4' | 'Letter' | 'Original';
    orientation: 'auto' | 'portrait' | 'landscape';
    marginMm: number;
}

export const nativeImageLayout: ImagePdfLayout = {
    mode: 'original',
    pageSize: 'Original',
    orientation: 'auto',
    marginMm: 0,
};

export interface PageDraw {
    pageWidth: number;
    pageHeight: number;
    x: number;
    y: number;
    width: number;
    height: number;
    rotate: number;
}

const MM_TO_PT = 72 / 25.4;
const A4_MM = { width: 210, height: 297 };
const LETTER_MM = { width: 215.9, height: 279.4 };

interface Slot {
    x: number;
    y: number;
    width: number;
    height: number;
}

/** Page box and draw rect. Rotation matches the previous pdf-lib placement. */
export function drawPlacement(
    storedWidth: number,
    storedHeight: number,
    orientation: number,
    layout: ImagePdfLayout,
): PageDraw {
    const visual = displaySize(storedWidth, storedHeight, orientation);
    if (visual.width < 1 || visual.height < 1) throw new Error('Image has no pixels');
    const page = pageDimensions(visual.width, visual.height, layout);
    const margin = marginPt(page.width, page.height, layout.marginMm);
    const frame = fitInside(visual.width, visual.height, page.width - margin * 2, page.height - margin * 2);
    const placed = placeImage(orientation, shiftSlot(frame, margin));
    return { pageWidth: page.width, pageHeight: page.height, ...placed };
}

function pageDimensions(width: number, height: number, layout: ImagePdfLayout): PixelSize {
    if (layout.pageSize === 'Original') return { width, height };
    const base = layout.pageSize === 'Letter' ? LETTER_MM : A4_MM;
    const landscape = layout.orientation === 'landscape' || (layout.orientation === 'auto' && width > height);
    return {
        width: (landscape ? base.height : base.width) * MM_TO_PT,
        height: (landscape ? base.width : base.height) * MM_TO_PT,
    };
}

function marginPt(pageWidth: number, pageHeight: number, marginMm: number): number {
    const margin = Math.max(0, marginMm) * MM_TO_PT;
    if (margin * 2 + 1 >= pageWidth || margin * 2 + 1 >= pageHeight) return 0;
    return margin;
}

function fitInside(imageWidth: number, imageHeight: number, areaWidth: number, areaHeight: number): Slot {
    const scale = Math.min(areaWidth / imageWidth, areaHeight / imageHeight);
    const width = imageWidth * scale;
    const height = imageHeight * scale;
    return { x: (areaWidth - width) / 2, y: (areaHeight - height) / 2, width, height };
}

function shiftSlot(slot: Slot, margin: number): Slot {
    return { x: slot.x + margin, y: slot.y + margin, width: slot.width, height: slot.height };
}

function placeImage(orientation: number, slot: Slot): Slot & { rotate: number } {
    if (orientation === 6) {
        return { x: slot.x, y: slot.y + slot.height, width: slot.height, height: slot.width, rotate: -90 };
    }
    if (orientation === 8) {
        return { x: slot.x + slot.width, y: slot.y, width: slot.height, height: slot.width, rotate: 90 };
    }
    if (orientation === 3) {
        return { x: slot.x + slot.width, y: slot.y + slot.height, width: slot.width, height: slot.height, rotate: 180 };
    }
    return { x: slot.x, y: slot.y, width: slot.width, height: slot.height, rotate: 0 };
}
