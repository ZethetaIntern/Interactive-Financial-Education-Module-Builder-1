import { describe, it, expect, beforeEach } from 'vitest';
import { useEditorStore } from './index';

describe('useEditorStore Undo/Redo', () => {
  beforeEach(() => {
    useEditorStore.setState({
      document: {
        moduleId: '1',
        title: 'Initial',
        description: '',
        version: '1.0.0',
        createdAt: '',
        updatedAt: '',
        author: '',
        metadata: {},
        blocks: [],
      },
      past: [],
      future: [],
      selectedBlockId: null,
    });
  });

  it('adds to past array on change and allows undo', () => {
    const store = useEditorStore.getState();
    store.updateTitle('Changed');
    
    const updatedStore = useEditorStore.getState();
    expect(updatedStore.past.length).toBe(1);
    expect(updatedStore.past[0].title).toBe('Initial');
    expect(updatedStore.document?.title).toBe('Changed');

    updatedStore.undo();
    const undoneStore = useEditorStore.getState();
    expect(undoneStore.document?.title).toBe('Initial');
    expect(undoneStore.future.length).toBe(1);
    expect(undoneStore.future[0].title).toBe('Changed');
  });

  it('allows redo', () => {
    const store = useEditorStore.getState();
    store.updateTitle('Changed');
    useEditorStore.getState().undo();
    useEditorStore.getState().redo();

    const redoneStore = useEditorStore.getState();
    expect(redoneStore.document?.title).toBe('Changed');
    expect(redoneStore.past.length).toBe(1);
  });

  it('invalidates future branch on new edit', () => {
    const store = useEditorStore.getState();
    store.updateTitle('Step 1');
    store.updateTitle('Step 2');
    
    useEditorStore.getState().undo(); // Back to Step 1
    
    // Now we have something in future, let's edit
    useEditorStore.getState().updateTitle('Diverged');

    const divergedStore = useEditorStore.getState();
    expect(divergedStore.future.length).toBe(0); // Pruned
    expect(divergedStore.document?.title).toBe('Diverged');
  });

  it('respects 50 step limit', () => {
    const store = useEditorStore.getState();
    for (let i = 0; i < 60; i++) {
      useEditorStore.getState().updateTitle(`Step ${i}`);
    }

    const state = useEditorStore.getState();
    expect(state.past.length).toBe(50);
    // 60 edits, 0 to 59. Current is "Step 59".
    // Past should contain "Step 9" through "Step 58"
    expect(state.past[0].title).toBe('Step 9');
  });
});
