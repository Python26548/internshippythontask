export type EditorObjectType = 'text' | 'image' | 'shape';

export interface TransformMatrix {
  a: number;
  b: number;
  c: number;
  d: number;
  e: number;
  f: number;
}

export interface PdfEditorObject {
  id: string;
  type: EditorObjectType;
  page: number;
  position: { x: number; y: number };
  dimensions: { width: number; height: number };
  rotation: number;
  transform: TransformMatrix;
  font?: {
    family: string;
    size: number;
    color: string;
    align: 'left' | 'center' | 'right';
    lineHeight: number;
  };
  text?: string;
  imageData?: string;
  lockedAspectRatio?: boolean;
}

export interface PdfPageMeta {
  pageNumber: number;
  width: number;
  height: number;
  scale: number;
}

export interface EditorDocument {
  id: string;
  name: string;
  fileData: string;
  pages: PdfPageMeta[];
}
