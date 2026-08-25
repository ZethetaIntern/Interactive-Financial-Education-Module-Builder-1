import { create } from 'zustand';
import { v4 as uuidv4 } from 'uuid';
import type { ModuleDocument, Block, BlockType } from '../types';
import { getBlockDefinition } from '../blocks/registry';

const MAX_HISTORY = 50;

interface EditorState {
  document: ModuleDocument | null;
  selectedBlockId: string | null;
  isPreviewMode: boolean;
  
  // History State
  past: ModuleDocument[];
  future: ModuleDocument[];
  
  // Actions
  initializeDocument: (doc: ModuleDocument) => void;
  updateTitle: (title: string) => void;
  selectBlock: (id: string | null) => void;
  addBlock: (type: BlockType, index?: number) => void;
  removeBlock: (id: string) => void;
  updateBlockContent: (id: string, content: unknown) => void;
  updateBlockSettings: (id: string, settings: Partial<Block['settings']>) => void;
  duplicateBlock: (id: string) => void;
  moveBlock: (id: string, newIndex: number) => void;

  // History Actions
  undo: () => void;
  redo: () => void;
  saveSnapshot: () => void;
  togglePreviewMode: () => void;
}

const createInitialDocument = (): ModuleDocument => ({
  moduleId: uuidv4(),
  title: 'Untitled Module',
  description: '',
  version: '1.0.0',
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
  author: 'Unknown',
  metadata: {},
  blocks: [],
});

export const useEditorStore = create<EditorState>((set, get) => ({
  document: createInitialDocument(),
  selectedBlockId: null,
  isPreviewMode: false,
  past: [],
  future: [],

  togglePreviewMode: () => set(state => ({ isPreviewMode: !state.isPreviewMode })),

  saveSnapshot: () => set((state) => {
    if (!state.document) return state;
    // Deep clone the document to prevent reference leaks
    const snapshot = JSON.parse(JSON.stringify(state.document));
    const newPast = [...state.past, snapshot];
    if (newPast.length > MAX_HISTORY) {
      newPast.shift(); // Remove oldest
    }
    return { past: newPast, future: [] };
  }),

  undo: () => set((state) => {
    if (state.past.length === 0 || !state.document) return state;
    const previous = state.past[state.past.length - 1];
    const newPast = state.past.slice(0, state.past.length - 1);
    
    // Deep clone current to future
    const currentSnapshot = JSON.parse(JSON.stringify(state.document));
    
    return {
      document: JSON.parse(JSON.stringify(previous)), // Deep clone to avoid mutating past
      past: newPast,
      future: [currentSnapshot, ...state.future],
      selectedBlockId: null, // Clear selection on undo
    };
  }),

  redo: () => set((state) => {
    if (state.future.length === 0 || !state.document) return state;
    const next = state.future[0];
    const newFuture = state.future.slice(1);

    // Deep clone current to past
    const currentSnapshot = JSON.parse(JSON.stringify(state.document));

    return {
      document: JSON.parse(JSON.stringify(next)),
      past: [...state.past, currentSnapshot],
      future: newFuture,
      selectedBlockId: null,
    };
  }),

  initializeDocument: (doc) => set({ document: doc, past: [], future: [] }),
  
  updateTitle: (title) => {
    get().saveSnapshot();
    set((state) => ({
      document: state.document ? { ...state.document, title, updatedAt: new Date().toISOString() } : null
    }));
  },

  selectBlock: (id) => set({ selectedBlockId: id }),

  addBlock: (type, index) => {
    const def = getBlockDefinition(type);
    if (!def) return;

    get().saveSnapshot();

    const newBlock: Block = {
      id: uuidv4(),
      type,
      order: 0,
      content: def.defaultContent,
      settings: { isVisible: true, isLocked: false }
    };

    set((state) => {
      if (!state.document) return state;
      const newBlocks = [...state.document.blocks];
      const insertIndex = index !== undefined ? index : newBlocks.length;
      newBlocks.splice(insertIndex, 0, newBlock);
      
      newBlocks.forEach((b, i) => { b.order = i; });

      return {
        document: { ...state.document, blocks: newBlocks, updatedAt: new Date().toISOString() },
        selectedBlockId: newBlock.id
      };
    });
  },

  removeBlock: (id) => {
    get().saveSnapshot();
    set((state) => {
      if (!state.document) return state;
      const newBlocks = state.document.blocks.filter(b => b.id !== id);
      newBlocks.forEach((b, i) => { b.order = i; });
      
      return {
        document: { ...state.document, blocks: newBlocks, updatedAt: new Date().toISOString() },
        selectedBlockId: state.selectedBlockId === id ? null : state.selectedBlockId
      };
    });
  },

  updateBlockContent: (id, content) => {
    // We expect the caller to debounce and call saveSnapshot if needed.
    // For TipTap text editing, we'll debounce at the component level to avoid
    // saving snapshot on every keystroke.
    set((state) => {
      if (!state.document) return state;
      const newBlocks = state.document.blocks.map(b => b.id === id ? { ...b, content } : b);
      return { document: { ...state.document, blocks: newBlocks, updatedAt: new Date().toISOString() } };
    });
  },

  updateBlockSettings: (id, settings) => {
    get().saveSnapshot();
    set((state) => {
      if (!state.document) return state;
      const newBlocks = state.document.blocks.map(b => 
        b.id === id ? { ...b, settings: { ...b.settings, ...settings } } : b
      );
      return { document: { ...state.document, blocks: newBlocks, updatedAt: new Date().toISOString() } };
    });
  },

  duplicateBlock: (id) => {
    get().saveSnapshot();
    set((state) => {
      if (!state.document) return state;
      const blockToDuplicate = state.document.blocks.find(b => b.id === id);
      if (!blockToDuplicate) return state;

      const index = state.document.blocks.findIndex(b => b.id === id);
      // Deep clone block content so they don't share references
      const newBlock = { ...blockToDuplicate, id: uuidv4(), content: JSON.parse(JSON.stringify(blockToDuplicate.content)) };
      
      const newBlocks = [...state.document.blocks];
      newBlocks.splice(index + 1, 0, newBlock);
      newBlocks.forEach((b, i) => { b.order = i; });

      return { 
        document: { ...state.document, blocks: newBlocks, updatedAt: new Date().toISOString() },
        selectedBlockId: newBlock.id
      };
    });
  },

  moveBlock: (id, newIndex) => {
    get().saveSnapshot();
    set((state) => {
      if (!state.document) return state;
      const blocks = [...state.document.blocks];
      const oldIndex = blocks.findIndex(b => b.id === id);
      if (oldIndex === -1) return state;

      const [movedBlock] = blocks.splice(oldIndex, 1);
      blocks.splice(newIndex, 0, movedBlock);
      blocks.forEach((b, i) => { b.order = i; });

      return { document: { ...state.document, blocks, updatedAt: new Date().toISOString() } };
    });
  }
}));
