# Advanced Browser-Based PDF Editor (Foundation)

This repository now contains a scalable foundation for a professional browser-based PDF editor with:

- **Frontend** (`/frontend`): React + TypeScript + PDF.js + Konva + Zustand.
- **Backend** (`/backend`): Node.js + Express + pdf-lib export pipeline.

## Key architecture decisions

1. **Visual editing layer**
   - The source PDF is rendered into a page background bitmap (PDF.js).
   - Editable objects (text/images/shapes) are represented in a structured object model in Zustand.
   - Raw PDF bytes are untouched during interactive editing.

2. **Coordinate mapping engine**
   - Object coordinates are normalized in PDF space.
   - Canvas transform helpers convert between PDF-space and zoomed canvas-space.

3. **Inline editing UX**
   - Double click a text object to edit at exact placement on canvas.
   - Text updates preserve object geometry and font metadata.

4. **Autosave + recovery**
   - Zustand state is persisted in browser `localStorage`.

5. **Export pipeline**
   - Backend receives source PDF + edited object graph.
   - A new PDF is generated with `pdf-lib`, copying original pages and redrawing edited text.

6. **WASM-ready seam**
   - Font/service layers are separated to support future integration of PDFium/MuPDF WASM modules.

## Getting started

### Frontend

```bash
cd frontend
npm install
npm run dev
```

### Backend

```bash
cd backend
npm install
npm run dev
```

Backend runs at `http://localhost:3001` and frontend expects export endpoint at `/api/pdf/export`.

## Current scope

- ✅ Multi-page PDF render with lazy page raster loading.
- ✅ Structured object graph for text elements.
- ✅ Inline text editing on canvas.
- ✅ Drag/move/resize/rotate text objects.
- ✅ Keyboard delete + undo/redo (`Delete`, `Ctrl/Cmd+Z`, `Ctrl/Cmd+Shift+Z`).
- ✅ PDF export with font mapping seam.

## Next expansion points

- Image/shape extraction and editing.
- Smart snapping/alignment guides.
- IndexedDB persistence for large docs.
- Collaborative editing + AI-assisted modifications.
