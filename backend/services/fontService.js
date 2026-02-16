// WASM-ready seam: replace with PDFium/MuPDF-backed font resolver in future.
export const resolveFont = async (pdfDoc, fontName) => {
  const { StandardFonts } = await import('pdf-lib');
  if (fontName?.toLowerCase().includes('times')) return pdfDoc.embedFont(StandardFonts.TimesRoman);
  if (fontName?.toLowerCase().includes('courier')) return pdfDoc.embedFont(StandardFonts.Courier);
  return pdfDoc.embedFont(StandardFonts.Helvetica);
};
