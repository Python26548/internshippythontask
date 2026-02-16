import express from 'express';
import { exportEditedPdf } from '../pdf-export/exportPdf.js';

export const pdfRouter = express.Router();

pdfRouter.post('/export', async (req, res) => {
  try {
    const { fileData, objects } = req.body;
    if (!fileData || !Array.isArray(objects)) {
      return res.status(400).json({ error: 'Invalid payload' });
    }

    const bytes = await exportEditedPdf(fileData, objects);
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', 'attachment; filename="edited.pdf"');
    return res.send(Buffer.from(bytes));
  } catch (error) {
    return res.status(500).json({ error: 'Failed to export PDF', detail: String(error) });
  }
});
