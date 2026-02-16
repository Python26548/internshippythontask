import express from 'express';
import cors from 'cors';
import { pdfRouter } from './routes/pdfRoutes.js';

const app = express();
app.use(cors());
app.use(express.json({ limit: '30mb' }));
app.use('/api/pdf', pdfRouter);

app.get('/health', (_, res) => {
  res.json({ status: 'ok', service: 'advanced-pdf-editor-backend' });
});

const PORT = 3001;
app.listen(PORT, () => {
  console.log(`PDF editor backend listening on http://localhost:${PORT}`);
});
