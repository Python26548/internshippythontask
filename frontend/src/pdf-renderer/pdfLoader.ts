import * as pdfjsLib from 'pdfjs-dist';
import { PdfEditorObject, PdfPageMeta } from '../types/editor';

pdfjsLib.GlobalWorkerOptions.workerSrc = `https://unpkg.com/pdfjs-dist@${pdfjsLib.version}/build/pdf.worker.min.mjs`;

const normalizeText = (text: string): string => text.replace(/\s+/g, ' ').trim();

export const loadPdf = async (file: File): Promise<{ pages: PdfPageMeta[]; objects: PdfEditorObject[]; data: string }> => {
  const buffer = await file.arrayBuffer();
  const data = btoa(String.fromCharCode(...new Uint8Array(buffer)));
  const pdf = await pdfjsLib.getDocument({ data: buffer }).promise;

  const pages: PdfPageMeta[] = [];
  const objects: PdfEditorObject[] = [];

  for (let i = 1; i <= pdf.numPages; i += 1) {
    const page = await pdf.getPage(i);
    const viewport = page.getViewport({ scale: 1 });
    pages.push({
      pageNumber: i,
      width: viewport.width,
      height: viewport.height,
      scale: 1
    });

    const text = await page.getTextContent();
    text.items.forEach((item, idx) => {
      if (!('str' in item)) return;
      const t = normalizeText(item.str);
      if (!t) return;
      const tx = item.transform;
      const fontSize = Math.abs(tx[3]);

      objects.push({
        id: `p${i}-t${idx}`,
        type: 'text',
        page: i,
        position: { x: tx[4], y: viewport.height - tx[5] - fontSize },
        dimensions: { width: item.width || Math.max(16, t.length * (fontSize * 0.6)), height: Math.max(fontSize * 1.3, 14) },
        rotation: 0,
        transform: { a: tx[0], b: tx[1], c: tx[2], d: tx[3], e: tx[4], f: tx[5] },
        font: {
          family: 'Helvetica',
          size: fontSize || 12,
          color: '#111827',
          align: 'left',
          lineHeight: 1.2
        },
        text: t
      });
    });
  }

  return { pages, objects, data };
};

export const getPageRaster = async (pdfData: string, pageNumber: number, scale: number): Promise<HTMLCanvasElement> => {
  const raw = Uint8Array.from(atob(pdfData), (char) => char.charCodeAt(0));
  const pdf = await pdfjsLib.getDocument({ data: raw }).promise;
  const page = await pdf.getPage(pageNumber);
  const viewport = page.getViewport({ scale });
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas context unavailable');

  canvas.width = viewport.width;
  canvas.height = viewport.height;
  await page.render({ canvasContext: ctx, viewport }).promise;
  return canvas;
};
