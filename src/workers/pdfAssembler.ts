import { drawPlacement, type ImagePdfLayout, type PageDraw } from './imageLayout';
import type { PreparedImage } from './pdfImage';

/** Builds a PDF from blob parts so image bytes are not copied into a second buffer. */
export class PdfAssembler {
    private readonly parts: BlobPart[] = [];
    private offset = 0;
    private nextId = 1;
    private readonly offsets: number[] = [0];
    private readonly pageIds: number[] = [];
    private readonly pagesId: number;
    private readonly catalogId: number;

    constructor() {
        this.pushAscii('%PDF-1.4\n');
        this.pagesId = this.reserve();
        this.catalogId = this.reserve();
    }

    /** Draw a JPEG so it fills a page of the original PDF point size. */
    addFilledJpeg(jpeg: Blob, pixels: Size, page: Size): void {
        const imageId = this.addStream(jpegDict(pixels), jpeg);
        const content = `q\n${num(page.width)} 0 0 ${num(page.height)} 0 0 cm\n/Im0 Do\nQ\n`;
        const contentId = this.addStream('', new Blob([content]));
        const placed: PageDraw = {
            pageWidth: page.width,
            pageHeight: page.height,
            x: 0,
            y: 0,
            width: page.width,
            height: page.height,
            rotate: 0,
        };
        this.pageIds.push(this.writePage(placed, contentId, imageId));
    }

    addPage(image: PreparedImage, layout: ImagePdfLayout): void {
        const placed = drawPlacement(image.storedWidth, image.storedHeight, image.orientation, layout);
        const smaskId = image.smask ? this.addStream(smaskDict(image), image.smask) : 0;
        const imageId = this.addStream(imageDict(image, smaskId), image.stream);
        const content = contentStream(placed);
        const contentId = this.addStream('', new Blob([content]));
        this.pageIds.push(this.writePage(placed, contentId, imageId));
    }

    finish(): Blob {
        const kids = this.pageIds.map((id) => `${id} 0 R`).join(' ');
        this.writeObject(this.pagesId, `<< /Type /Pages /Kids [${kids}] /Count ${this.pageIds.length} >>`);
        this.writeObject(this.catalogId, `<< /Type /Catalog /Pages ${this.pagesId} 0 R >>`);
        const startxref = this.offset;
        this.pushAscii(xrefTable(this.offsets, this.nextId, this.catalogId, startxref));
        return new Blob(this.parts, { type: 'application/pdf' });
    }

    private addStream(dict: string, data: Blob): number {
        const id = this.reserve();
        const prefix = dict.length > 0 ? `${dict} ` : '';
        this.offsets[id] = this.offset;
        this.pushAscii(`${id} 0 obj\n<< ${prefix}/Length ${data.size} >>\nstream\n`);
        this.parts.push(data);
        this.offset += data.size;
        this.pushAscii('\nendstream\nendobj\n');
        return id;
    }

    private writePage(placed: PageDraw, contentId: number, imageId: number): number {
        const id = this.reserve();
        const box = `${num(placed.pageWidth)} ${num(placed.pageHeight)}`;
        const body = `<< /Type /Page /Parent ${this.pagesId} 0 R /MediaBox [0 0 ${box}] /Contents ${contentId} 0 R /Resources << /XObject << /Im0 ${imageId} 0 R >> >> >>`;
        this.writeObject(id, body);
        return id;
    }

    private writeObject(id: number, body: string): void {
        this.offsets[id] = this.offset;
        this.pushAscii(`${id} 0 obj\n${body}\nendobj\n`);
    }

    private reserve(): number {
        const id = this.nextId;
        this.nextId += 1;
        return id;
    }

    private pushAscii(text: string): void {
        this.parts.push(text);
        this.offset += text.length;
    }
}

interface Size {
    width: number;
    height: number;
}

function jpegDict(pixels: Size): string {
    return [
        '/Type /XObject',
        '/Subtype /Image',
        `/Width ${Math.max(1, Math.round(pixels.width))}`,
        `/Height ${Math.max(1, Math.round(pixels.height))}`,
        '/ColorSpace /DeviceRGB',
        '/BitsPerComponent 8',
        '/Filter /DCTDecode',
    ].join(' ');
}

function imageDict(image: PreparedImage, smaskId: number): string {
    const parts = [
        '/Type /XObject',
        '/Subtype /Image',
        `/Width ${image.storedWidth}`,
        `/Height ${image.storedHeight}`,
        `/ColorSpace /${image.colorSpace}`,
        `/BitsPerComponent ${image.bits}`,
        `/Filter /${image.filter}`,
    ];
    if (image.decodeParms) parts.push(`/DecodeParms << ${image.decodeParms} >>`);
    if (image.decode) parts.push(`/Decode [${image.decode}]`);
    if (smaskId > 0) parts.push(`/SMask ${smaskId} 0 R`);
    return parts.join(' ');
}

function smaskDict(image: PreparedImage): string {
    return [
        '/Type /XObject',
        '/Subtype /Image',
        `/Width ${image.storedWidth}`,
        `/Height ${image.storedHeight}`,
        '/ColorSpace /DeviceGray',
        '/BitsPerComponent 8',
        '/Filter /FlateDecode',
    ].join(' ');
}

function contentStream(placed: PageDraw): string {
    const turn = turnCommand(placed.rotate);
    const origin = `1 0 0 1 ${num(placed.x)} ${num(placed.y)} cm\n`;
    const scale = `${num(placed.width)} 0 0 ${num(placed.height)} 0 0 cm\n`;
    return `q\n${origin}${turn}${scale}/Im0 Do\nQ\n`;
}

function turnCommand(rotate: number): string {
    if (rotate === -90) return '0 -1 1 0 0 0 cm\n';
    if (rotate === 90) return '0 1 -1 0 0 0 cm\n';
    if (rotate === 180) return '-1 0 0 -1 0 0 cm\n';
    return '';
}

function num(value: number): string {
    const rounded = Math.round(value * 1000) / 1000;
    return Object.is(rounded, -0) ? '0' : String(rounded);
}

function xrefTable(offsets: number[], size: number, root: number, startxref: number): string {
    let body = `xref\n0 ${size}\n`;
    body += entry(0, 'f', 65535);
    for (let id = 1; id < size; id += 1) body += entry(offsets[id] ?? 0, 'n', 0);
    body += `trailer\n<< /Size ${size} /Root ${root} 0 R >>\nstartxref\n${startxref}\n%%EOF\n`;
    return body;
}

function entry(offset: number, kind: 'n' | 'f', generation: number): string {
    return `${String(offset).padStart(10, '0')} ${String(generation).padStart(5, '0')} ${kind} \n`;
}
