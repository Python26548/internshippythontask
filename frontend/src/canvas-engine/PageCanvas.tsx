import { useEffect, useMemo, useRef, useState } from 'react';
import { Layer, Rect, Stage, Text, Transformer, Image as KonvaImage } from 'react-konva';
import { PdfEditorObject, PdfPageMeta } from '../types/editor';
import { toCanvasPosition, toPdfPosition } from '../utils/coords';

interface PageCanvasProps {
  page: PdfPageMeta;
  zoom: number;
  objects: PdfEditorObject[];
  background: HTMLCanvasElement | null;
  selectedId: string | null;
  onSelect: (id: string | null) => void;
  onUpdate: (id: string, patch: Partial<PdfEditorObject>) => void;
}

export const PageCanvas = ({ page, zoom, objects, background, selectedId, onSelect, onUpdate }: PageCanvasProps) => {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editorValue, setEditorValue] = useState('');
  const textAreaRef = useRef<HTMLTextAreaElement | null>(null);
  const transformerRef = useRef<any>(null);

  const width = page.width * zoom;
  const height = page.height * zoom;

  const pageObjects = useMemo(() => objects.filter((obj) => obj.page === page.pageNumber), [objects, page.pageNumber]);

  useEffect(() => {
    if (textAreaRef.current && editingId) {
      textAreaRef.current.focus();
    }
  }, [editingId]);

  useEffect(() => {
    if (transformerRef.current) {
      const stage = transformerRef.current.getStage();
      const selectedNode = stage.findOne(`#${selectedId}`);
      transformerRef.current.nodes(selectedNode ? [selectedNode] : []);
      transformerRef.current.getLayer()?.batchDraw();
    }
  }, [selectedId, pageObjects]);

  return (
    <div style={{ position: 'relative', width, height, margin: '24px auto', borderRadius: 16, overflow: 'hidden' }}>
      <Stage width={width} height={height} onMouseDown={(e) => e.target === e.target.getStage() && onSelect(null)}>
        <Layer>
          {background && <KonvaImage image={background} width={width} height={height} />}
          <Rect width={width} height={height} fill="rgba(255,255,255,0.01)" listening={false} />
        </Layer>
        <Layer>
          {pageObjects.map((obj) => {
            const p = toCanvasPosition(obj, zoom);
            const common = {
              id: obj.id,
              key: obj.id,
              x: p.x,
              y: p.y,
              rotation: obj.rotation,
              draggable: true,
              onDragEnd: (evt: any) => {
                const pos = toPdfPosition(evt.target.x(), evt.target.y(), zoom);
                onUpdate(obj.id, { position: pos });
              },
              onClick: () => onSelect(obj.id)
            };

            if (obj.type === 'text') {
              return (
                <Text
                  {...common}
                  text={obj.text ?? ''}
                  width={obj.dimensions.width * zoom}
                  height={obj.dimensions.height * zoom}
                  fontSize={(obj.font?.size ?? 12) * zoom}
                  fontFamily={obj.font?.family ?? 'Helvetica'}
                  fill={obj.font?.color ?? '#111827'}
                  align={obj.font?.align ?? 'left'}
                  lineHeight={obj.font?.lineHeight ?? 1.2}
                  onDblClick={() => {
                    setEditingId(obj.id);
                    setEditorValue(obj.text ?? '');
                  }}
                />
              );
            }

            return null;
          })}
          <Transformer
            ref={transformerRef}
            rotateEnabled
            enabledAnchors={['top-left', 'top-right', 'bottom-left', 'bottom-right']}
            onTransformEnd={(evt) => {
              const node = evt.target;
              const id = node.id();
              const scaleX = node.scaleX();
              const scaleY = node.scaleY();
              node.scaleX(1);
              node.scaleY(1);
              onUpdate(id, {
                dimensions: {
                  width: (node.width() * scaleX) / zoom,
                  height: (node.height() * scaleY) / zoom
                },
                rotation: node.rotation()
              });
            }}
          />
        </Layer>
      </Stage>

      {editingId && (() => {
        const target = pageObjects.find((obj) => obj.id === editingId);
        if (!target) return null;
        const p = toCanvasPosition(target, zoom);
        return (
          <textarea
            ref={textAreaRef}
            value={editorValue}
            onChange={(e) => setEditorValue(e.target.value)}
            onBlur={() => {
              onUpdate(target.id, { text: editorValue });
              setEditingId(null);
            }}
            style={{
              position: 'absolute',
              left: p.x,
              top: p.y,
              width: target.dimensions.width * zoom,
              height: target.dimensions.height * zoom,
              fontSize: (target.font?.size ?? 12) * zoom,
              fontFamily: target.font?.family,
              color: target.font?.color,
              lineHeight: `${target.font?.lineHeight ?? 1.2}`,
              resize: 'none',
              border: '1px dashed #93c5fd',
              background: 'rgba(255,255,255,0.92)',
              outline: 'none'
            }}
          />
        );
      })()}
    </div>
  );
};
