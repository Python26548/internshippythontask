import { PdfEditorObject } from '../types/editor';

export const exportEditedPdf = async (fileData: string, objects: PdfEditorObject[]): Promise<Blob> => {
  const response = await fetch('http://localhost:3001/api/pdf/export', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ fileData, objects })
  });

  if (!response.ok) {
    throw new Error('Failed to export PDF');
  }

  return await response.blob();
};
