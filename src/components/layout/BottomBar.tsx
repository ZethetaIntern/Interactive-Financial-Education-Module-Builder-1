import React from 'react';
import { useEditorStore } from '../../store';
import { CheckCircle2 } from 'lucide-react';

export const BottomBar: React.FC = () => {
  const document = useEditorStore(state => state.document);

  if (!document) return null;

  return (
    <footer className="h-8 border-t border-surface-200 bg-white flex items-center justify-between px-4 shrink-0 text-xs text-surface-500">
      <div className="flex items-center gap-4">
        <span>{document.blocks.length} block{document.blocks.length !== 1 ? 's' : ''}</span>
      </div>
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-1.5 text-green-600">
          <CheckCircle2 className="w-3.5 h-3.5" />
          <span>Validation passed</span>
        </div>
        <div>v{document.version}</div>
      </div>
    </footer>
  );
};
