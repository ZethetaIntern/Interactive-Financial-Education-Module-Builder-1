import React, { useState } from 'react';
import { Monitor, Tablet, Smartphone, X } from 'lucide-react';
import { motion } from 'framer-motion';
import { useEditorStore } from '../../store';
import { blockRegistry } from '../../blocks/registry';

export const LivePreviewModal: React.FC = () => {
  const isPreviewMode = useEditorStore(state => state.isPreviewMode);
  const togglePreviewMode = useEditorStore(state => state.togglePreviewMode);
  const document = useEditorStore(state => state.document);
  const [device, setDevice] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');

  if (!isPreviewMode || !document) return null;

  const width = device === 'desktop' ? 1440 : device === 'tablet' ? 768 : 375;

  return (
    <div className="fixed inset-0 z-[100] flex flex-col bg-surface-900/95 backdrop-blur-sm">
      {/* Toolbar */}
      <div className="h-16 flex items-center justify-between px-6 border-b border-surface-700 bg-surface-900 text-white shrink-0">
        <div className="text-lg font-semibold">{document.title} - Live Preview</div>
        <div className="flex items-center gap-2 bg-surface-800 p-1 rounded-lg">
          <button 
            onClick={() => setDevice('desktop')} 
            className={`p-2 rounded ${device === 'desktop' ? 'bg-surface-600 text-white' : 'text-surface-400 hover:bg-surface-700 hover:text-white'}`}
            title="Desktop (1440px)"
          >
            <Monitor className="w-5 h-5" />
          </button>
          <button 
            onClick={() => setDevice('tablet')} 
            className={`p-2 rounded ${device === 'tablet' ? 'bg-surface-600 text-white' : 'text-surface-400 hover:bg-surface-700 hover:text-white'}`}
            title="Tablet (768px)"
          >
            <Tablet className="w-5 h-5" />
          </button>
          <button 
            onClick={() => setDevice('mobile')} 
            className={`p-2 rounded ${device === 'mobile' ? 'bg-surface-600 text-white' : 'text-surface-400 hover:bg-surface-700 hover:text-white'}`}
            title="Mobile (375px)"
          >
            <Smartphone className="w-5 h-5" />
          </button>
        </div>
        <button onClick={togglePreviewMode} className="p-2 hover:bg-surface-800 rounded-lg text-surface-400 hover:text-white transition-colors">
          <X className="w-6 h-6" />
        </button>
      </div>

      {/* Frame */}
      <div className="flex-1 overflow-auto flex justify-center p-8 bg-surface-950 items-start">
        <motion.div 
          layout
          animate={{ width }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
          className="bg-white rounded-lg shadow-2xl overflow-hidden min-h-[800px] h-full flex flex-col relative"
        >
          {/* Mock Browser Header for realism */}
          <div className="h-10 bg-surface-100 border-b border-surface-200 flex items-center px-4 gap-2 shrink-0">
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-red-400"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
              <div className="w-3 h-3 rounded-full bg-green-400"></div>
            </div>
            <div className="mx-auto flex-1 max-w-md h-6 bg-white rounded-md border border-surface-200 flex items-center justify-center text-xs text-surface-400">
              eduforge.app/preview/{document.moduleId.split('-')[0]}
            </div>
          </div>
          
          {/* Content Area */}
          <div className="flex-1 overflow-y-auto p-4 md:p-8 lg:p-12 relative w-full h-full custom-scrollbar text-surface-900">
            <div className="max-w-4xl mx-auto space-y-8 pb-32">
              <h1 className="text-4xl font-extrabold text-surface-900 mb-8 pb-6 border-b border-surface-200">{document.title}</h1>
              {document.blocks.filter(b => b.settings.isVisible).map(block => {
                const def = blockRegistry[block.type];
                if (!def) return null;
                return (
                  <div key={block.id} className="preview-block relative">
                    <def.renderer content={block.content} />
                  </div>
                );
              })}
              {document.blocks.length === 0 && (
                <div className="text-center py-20 text-surface-400">
                  This module is empty.
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};
