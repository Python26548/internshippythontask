import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { EditorDocument, PdfEditorObject, PdfPageMeta } from '../types/editor';

interface EditorState {
  document: EditorDocument | null;
  pages: PdfPageMeta[];
  objects: PdfEditorObject[];
  selectedId: string | null;
  zoom: number;
  undoStack: PdfEditorObject[][];
  redoStack: PdfEditorObject[][];
  setDocument: (doc: EditorDocument) => void;
  upsertObjects: (objects: PdfEditorObject[]) => void;
  updateObject: (id: string, patch: Partial<PdfEditorObject>) => void;
  deleteSelected: () => void;
  undo: () => void;
  redo: () => void;
  selectObject: (id: string | null) => void;
  setZoom: (zoom: number) => void;
  clear: () => void;
}

const snapshot = (objects: PdfEditorObject[]) => objects.map((obj) => ({ ...obj, position: { ...obj.position }, dimensions: { ...obj.dimensions } }));

export const useEditorStore = create<EditorState>()(
  persist(
    (set) => ({
      document: null,
      pages: [],
      objects: [],
      selectedId: null,
      zoom: 1,
      undoStack: [],
      redoStack: [],
      setDocument: (doc) => set({ document: doc, pages: doc.pages }),
      upsertObjects: (objects) =>
        set((state) => {
          const map = new Map(state.objects.map((obj) => [obj.id, obj]));
          for (const obj of objects) map.set(obj.id, obj);
          return { objects: [...map.values()] };
        }),
      updateObject: (id, patch) =>
        set((state) => ({
          undoStack: [...state.undoStack, snapshot(state.objects)],
          redoStack: [],
          objects: state.objects.map((obj) => (obj.id === id ? { ...obj, ...patch } : obj))
        })),
      deleteSelected: () =>
        set((state) => {
          if (!state.selectedId) return state;
          return {
            undoStack: [...state.undoStack, snapshot(state.objects)],
            redoStack: [],
            objects: state.objects.filter((obj) => obj.id !== state.selectedId),
            selectedId: null
          };
        }),
      undo: () =>
        set((state) => {
          const previous = state.undoStack[state.undoStack.length - 1];
          if (!previous) return state;
          return {
            objects: previous,
            undoStack: state.undoStack.slice(0, -1),
            redoStack: [...state.redoStack, snapshot(state.objects)]
          };
        }),
      redo: () =>
        set((state) => {
          const next = state.redoStack[state.redoStack.length - 1];
          if (!next) return state;
          return {
            objects: next,
            redoStack: state.redoStack.slice(0, -1),
            undoStack: [...state.undoStack, snapshot(state.objects)]
          };
        }),
      selectObject: (id) => set({ selectedId: id }),
      setZoom: (zoom) => set({ zoom }),
      clear: () =>
        set({ document: null, pages: [], objects: [], selectedId: null, zoom: 1, undoStack: [], redoStack: [] })
    }),
    {
      name: 'advanced-pdf-editor-session',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        document: state.document,
        pages: state.pages,
        objects: state.objects,
        zoom: state.zoom
      })
    }
  )
);
