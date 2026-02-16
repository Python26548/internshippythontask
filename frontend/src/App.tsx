import { useEffect } from 'react';
import { PdfEditor } from './editor/PdfEditor';
import { useEditorStore } from './editor/store';
import { exportEditedPdf } from './services/api';

function App() {
  const { document: activeDocument, objects, deleteSelected, undo, redo } = useEditorStore();

  useEffect(() => {
    const handler = (event: KeyboardEvent) => {
      if (event.key === 'Delete' || event.key === 'Backspace') {
        deleteSelected();
      }
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'z') {
        event.preventDefault();
        if (event.shiftKey) redo();
        else undo();
      }
    };

    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [deleteSelected, undo, redo]);

  const onExport = async () => {
    if (!activeDocument) return;
    const blob = await exportEditedPdf(activeDocument.fileData, objects);
    const url = URL.createObjectURL(blob);
    const anchor = window.document.createElement('a');
    anchor.href = url;
    anchor.download = `edited-${activeDocument.name}`;
    anchor.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="app-shell">
      <div className="app-header">
        <h1>Advanced Browser-Based PDF Editor</h1>
        <button onClick={() => void onExport()} disabled={!activeDocument}>
          Export Edited PDF
        </button>
      </div>
      <PdfEditor />
    </div>
  );
}

export default App;
