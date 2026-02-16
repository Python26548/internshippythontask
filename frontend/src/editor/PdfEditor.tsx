import { useEffect, useMemo, useRef, useState } from 'react';
import { useEditorStore } from './store';
import { loadPdf, getPageRaster } from '../pdf-renderer/pdfLoader';
import { PageCanvas } from '../canvas-engine/PageCanvas';

export const PdfEditor = () => {
  const { document, pages, objects, selectedId, zoom, setDocument, upsertObjects, updateObject, selectObject, setZoom } = useEditorStore();
  const [rasterPages, setRasterPages] = useState<Record<number, HTMLCanvasElement>>({});
  const [visiblePages, setVisiblePages] = useState<Set<number>>(new Set());
  const observerRef = useRef<IntersectionObserver | null>(null);

  const pageRefs = useMemo(
    () => new Map(pages.map((page) => [page.pageNumber, { current: null as HTMLDivElement | null }])),
    [pages]
  );

  useEffect(() => {
    if (!document) return;
    const loadVisiblePageImages = async () => {
      const entries = Array.from(visiblePages);
      for (const pageNumber of entries) {
        if (rasterPages[pageNumber]) continue;
        const canvas = await getPageRaster(document.fileData, pageNumber, zoom);
        setRasterPages((prev) => ({ ...prev, [pageNumber]: canvas }));
      }
    };
    void loadVisiblePageImages();
  }, [visiblePages, document, zoom, rasterPages]);

  useEffect(() => {
    observerRef.current?.disconnect();
    observerRef.current = new IntersectionObserver(
      (entries) => {
        setVisiblePages((current) => {
          const next = new Set(current);
          entries.forEach((entry) => {
            const pageNumber = Number((entry.target as HTMLElement).dataset.page);
            if (entry.isIntersecting) next.add(pageNumber);
            else next.delete(pageNumber);
          });
          return next;
        });
      },
      { rootMargin: '500px 0px' }
    );

    for (const [pageNumber, ref] of pageRefs.entries()) {
      if (ref.current) {
        ref.current.dataset.page = String(pageNumber);
        observerRef.current.observe(ref.current);
      }
    }

    return () => observerRef.current?.disconnect();
  }, [pageRefs]);

  const onUpload = async (file: File) => {
    const parsed = await loadPdf(file);
    setDocument({
      id: crypto.randomUUID(),
      name: file.name,
      fileData: parsed.data,
      pages: parsed.pages
    });
    upsertObjects(parsed.objects);
    setRasterPages({});
    setVisiblePages(new Set([1]));
  };

  return (
    <div className="editor-shell">
      <header className="toolbar">
        <input type="file" accept="application/pdf" onChange={(e) => e.target.files?.[0] && void onUpload(e.target.files[0])} />
        <button onClick={() => setZoom(Math.max(0.5, zoom - 0.1))}>-</button>
        <span>{Math.round(zoom * 100)}%</span>
        <button onClick={() => setZoom(Math.min(3, zoom + 0.1))}>+</button>
        <span>{document ? document.name : 'No document loaded'}</span>
      </header>
      <main className="canvas-scroll-area">
        {pages.map((page) => (
          <div key={page.pageNumber} ref={pageRefs.get(page.pageNumber)}>
            <PageCanvas
              page={page}
              zoom={zoom}
              objects={objects}
              background={rasterPages[page.pageNumber] ?? null}
              selectedId={selectedId}
              onSelect={selectObject}
              onUpdate={updateObject}
            />
          </div>
        ))}
      </main>
    </div>
  );
};
