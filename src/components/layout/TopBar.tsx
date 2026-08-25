import React from 'react';
import { useEditorStore } from '../../store';
import { Eye, Download, Upload, Save } from 'lucide-react';
import { UndoRedoToolbar } from './UndoRedoToolbar';
import { exportModuleToJson } from '../../services/io/export';
import { importModuleFromJson } from '../../services/io/import';

export const TopBar: React.FC = () => {
  const document = useEditorStore(state => state.document);
  const updateTitle = useEditorStore(state => state.updateTitle);
  const isPreviewMode = useEditorStore(state => state.isPreviewMode);
  const togglePreviewMode = useEditorStore(state => state.togglePreviewMode);
  const initializeDocument = useEditorStore(state => state.initializeDocument);
  const fileInputRef = React.useRef<HTMLInputElement>(null);

  if (!document) return null;

  const handleExport = () => {
    exportModuleToJson(document);
  };

  const handleImport = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    
    if (window.confirm("Importing a module will replace your current unsaved changes. Continue?")) {
      try {
        const doc = await importModuleFromJson(file);
        initializeDocument(doc);
      } catch (error: any) {
        alert(error.message);
      }
    }
    
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <header className="h-16 border-b border-surface-200 bg-white flex items-center justify-between px-6 shrink-0">
      <div className="flex items-center gap-4">
        <div className="font-bold text-primary-700 text-lg">EduForge</div>
        <div className="h-6 w-px bg-surface-200" />
        <input 
          type="text" 
          value={document.title}
          onChange={(e) => updateTitle(e.target.value)}
          className="font-medium text-surface-900 border-none outline-none focus:ring-2 focus:ring-primary-500 rounded px-2 py-1 bg-transparent hover:bg-surface-50 transition-colors"
          placeholder="Module Title"
        />
        <div className="flex items-center text-xs text-surface-400 gap-1 ml-2">
          <Save className="w-3 h-3" />
          <span>Saved</span>
        </div>
      </div>
      
      <div className="flex items-center gap-2">
        <UndoRedoToolbar />
        <div className="h-6 w-px bg-surface-200 mx-2" />
        <input 
          type="file" 
          accept=".json" 
          ref={fileInputRef} 
          onChange={handleImport} 
          className="hidden" 
        />
        <button 
          onClick={() => fileInputRef.current?.click()}
          className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-surface-700 hover:bg-surface-100 rounded-lg transition-colors"
        >
          <Upload className="w-4 h-4" /> Import
        </button>
        <button 
          onClick={handleExport}
          className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-surface-700 hover:bg-surface-100 rounded-lg transition-colors"
        >
          <Download className="w-4 h-4" /> Export
        </button>
        <button 
          onClick={togglePreviewMode}
          className={`flex items-center gap-2 px-3 py-2 text-sm font-medium rounded-lg transition-colors ml-2 ${isPreviewMode ? 'bg-surface-800 text-white hover:bg-surface-900' : 'text-primary-700 bg-primary-50 hover:bg-primary-100'}`}
        >
          <Eye className="w-4 h-4" /> {isPreviewMode ? 'Exit Preview' : 'Preview'}
        </button>
      </div>
    </header>
  );
};
