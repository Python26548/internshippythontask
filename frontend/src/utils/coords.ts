import { PdfEditorObject } from '../types/editor';

export const toCanvasPosition = (obj: PdfEditorObject, zoom: number) => ({
  x: obj.position.x * zoom,
  y: obj.position.y * zoom
});

export const toPdfPosition = (x: number, y: number, zoom: number) => ({
  x: x / zoom,
  y: y / zoom
});
