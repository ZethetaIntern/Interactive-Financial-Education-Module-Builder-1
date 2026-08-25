import React, { useEffect } from 'react';
import { Undo2, Redo2 } from 'lucide-react';
import { useEditorStore } from '../../store';

export const UndoRedoToolbar: React.FC = () => {
  const undo = useEditorStore(state => state.undo);
  const redo = useEditorStore(state => state.redo);
  const past = useEditorStore(state => state.past);
  const future = useEditorStore(state => state.future);

  const canUndo = past.length > 0;
  const canRedo = future.length > 0;

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Don't intercept if user is typing in an input/textarea
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
        return; // Allow native undo/redo in text fields, or we can override it if we want global.
        // Actually, for TipTap, native undo is disabled if we use our own history, 
        // but TipTap has its own history extension! Wait, if we use TipTap's history, 
        // it conflicts with global history. We should probably disable TipTap's history 
        // or just let global handle block-level stuff.
      }

      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') {
        if (e.shiftKey) {
          e.preventDefault();
          redo();
        } else {
          e.preventDefault();
          undo();
        }
      } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'y') {
        e.preventDefault();
        redo();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [undo, redo]);

  return (
    <div className="flex items-center gap-1 bg-white border border-surface-200 rounded-lg p-1 shadow-sm">
      <button
        onClick={undo}
        disabled={!canUndo}
        className={`p-1.5 rounded ${canUndo ? 'text-surface-700 hover:bg-surface-100' : 'text-surface-300 cursor-not-allowed'}`}
        title="Undo (Ctrl+Z)"
      >
        <Undo2 className="w-4 h-4" />
      </button>
      <div className="w-px h-4 bg-surface-200" />
      <button
        onClick={redo}
        disabled={!canRedo}
        className={`p-1.5 rounded ${canRedo ? 'text-surface-700 hover:bg-surface-100' : 'text-surface-300 cursor-not-allowed'}`}
        title="Redo (Ctrl+Y)"
      >
        <Redo2 className="w-4 h-4" />
      </button>
    </div>
  );
};
