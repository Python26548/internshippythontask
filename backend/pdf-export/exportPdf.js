import { PDFDocument, rgb, degrees } from 'pdf-lib';
import { resolveFont } from '../services/fontService.js';

const hexToRgb = (hex) => {
  const clean = hex.replace('#', '');
  const parsed = Number.parseInt(clean, 16);
  const r = ((parsed >> 16) & 255) / 255;
  const g = ((parsed >> 8) & 255) / 255;
  const b = (parsed & 255) / 255;
  return rgb(r, g, b);
};

export const exportEditedPdf = async (base64Pdf, objects) => {
  const sourceBytes = Uint8Array.from(Buffer.from(base64Pdf, 'base64'));
  const sourcePdf = await PDFDocument.load(sourceBytes);
  const outputPdf = await PDFDocument.create();
  const copiedPages = await outputPdf.copyPages(sourcePdf, sourcePdf.getPageIndices());

  copiedPages.forEach((page) => outputPdf.addPage(page));

  for (const object of objects) {
    const page = outputPdf.getPage(object.page - 1);
    if (!page) continue;

    if (object.type === 'text' && object.text) {
      const font = await resolveFont(outputPdf, object.font?.family);
      page.drawText(object.text, {
        x: object.position.x,
        y: page.getHeight() - object.position.y - object.dimensions.height,
        size: object.font?.size ?? 12,
        lineHeight: (object.font?.size ?? 12) * (object.font?.lineHeight ?? 1.2),
        font,
        color: hexToRgb(object.font?.color ?? '#111827'),
        rotate: degrees(object.rotation ?? 0),
        maxWidth: object.dimensions.width
      });
    }
  }

  return await outputPdf.save();
};
