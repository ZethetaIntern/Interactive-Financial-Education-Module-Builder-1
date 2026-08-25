import React from 'react';
import { useEditorStore } from '../../store';
import { blockRegistry } from '../../blocks/registry';
import { Settings2, Trash2, Copy } from 'lucide-react';

export const RightSidebar: React.FC = () => {
  const document = useEditorStore(state => state.document);
  const selectedBlockId = useEditorStore(state => state.selectedBlockId);
  const updateBlockSettings = useEditorStore(state => state.updateBlockSettings);
  const removeBlock = useEditorStore(state => state.removeBlock);
  const duplicateBlock = useEditorStore(state => state.duplicateBlock);
  const updateBlockContent = useEditorStore(state => state.updateBlockContent);

  if (!document) return null;

  const selectedBlock = document.blocks.find(b => b.id === selectedBlockId);

  return (
    <aside className="w-80 border-l border-surface-200 bg-white flex flex-col shrink-0">
      <div className="p-4 border-b border-surface-200 flex items-center gap-2">
        <Settings2 className="w-5 h-5 text-surface-500" />
        <h2 className="text-sm font-semibold text-surface-900">Block Settings</h2>
      </div>
      
      <div className="flex-1 overflow-y-auto p-4">
        {selectedBlock ? (
          <div className="space-y-6">
            <div>
              <div className="text-xs font-medium text-surface-500 uppercase tracking-wider mb-2">Block Info</div>
              <div className="bg-surface-50 p-3 rounded-lg border border-surface-100 text-sm">
                <span className="font-semibold text-surface-900">{blockRegistry[selectedBlock.type]?.label}</span>
                <div className="text-surface-500 mt-1 text-xs">ID: {selectedBlock.id.split('-')[0]}...</div>
              </div>
            </div>

            <div className="space-y-3">
              <label className="flex items-center justify-between">
                <span className="text-sm font-medium text-surface-700">Visible to users</span>
                <input 
                  type="checkbox" 
                  checked={selectedBlock.settings.isVisible} 
                  onChange={(e) => {
                    const currentSettings = document.blocks.find(b => b.id === selectedBlockId)?.settings || { isVisible: true, isLocked: false };
                    updateBlockSettings(selectedBlock.id, { ...currentSettings, isVisible: e.target.checked } as any);
                  }}
                  className="rounded text-primary-600 focus:ring-primary-500 w-4 h-4 accent-primary-600"
                />
              </label>
              <label className="flex items-center justify-between">
                <span className="text-sm font-medium text-surface-700">Locked</span>
                <input 
                  type="checkbox" 
                  checked={selectedBlock.settings.isLocked} 
                  onChange={(e) => updateBlockSettings(selectedBlock.id, { isLocked: e.target.checked })}
                  className="rounded text-primary-600 focus:ring-primary-500 w-4 h-4 accent-primary-600"
                />
              </label>
            </div>

            <div className="pt-4 border-t border-surface-200 flex gap-2">
              <button 
                onClick={() => duplicateBlock(selectedBlock.id)}
                className="flex-1 flex items-center justify-center gap-2 px-3 py-2 text-sm font-medium text-surface-700 bg-surface-50 border border-surface-200 rounded-lg hover:bg-surface-100 transition-colors"
              >
                <Copy className="w-4 h-4" /> Duplicate
              </button>
              <button 
                onClick={() => removeBlock(selectedBlock.id)}
                className="flex items-center justify-center p-2 text-red-600 bg-red-50 border border-red-100 rounded-lg hover:bg-red-100 transition-colors"
                aria-label="Delete Block"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>

            {/* Dynamic Block Settings */}
            {blockRegistry[selectedBlock.type] && (
              <div className="pt-4 border-t border-surface-200">
                <div className="text-xs font-medium text-surface-500 uppercase tracking-wider mb-4">Block Settings</div>
                {(() => {
                  const SettingsComponent = blockRegistry[selectedBlock.type].settings;
                  return (
                    <SettingsComponent 
                      settings={selectedBlock.settings} 
                      onChange={(newSettings) => updateBlockSettings(selectedBlock.id, newSettings as any)} 
                      content={selectedBlock.content}
                      onChangeContent={(newContent) => updateBlockContent(selectedBlock.id, newContent)}
                    />
                  );
                })()}
              </div>
            )}
          </div>
        ) : (
          <div className="h-full flex flex-col items-center justify-center text-center text-surface-400">
            <Settings2 className="w-12 h-12 mb-3 text-surface-200" />
            <p className="text-sm">Select a block to edit its settings</p>
          </div>
        )}
      </div>
    </aside>
  );
};
