import React from 'react';
import { useEditorStore } from '../../store';
import { Blocks } from 'lucide-react';

export const EmptyState: React.FC = () => {
  const addBlock = useEditorStore(state => state.addBlock);

  return (
    <div className="h-full flex flex-col items-center justify-center max-w-md mx-auto text-center p-8">
      <div className="w-16 h-16 bg-primary-50 rounded-2xl flex items-center justify-center mb-6">
        <Blocks className="w-8 h-8 text-primary-600" />
      </div>
      <h3 className="text-xl font-bold text-surface-900 mb-2">Start building your financial module</h3>
      <p className="text-surface-500 mb-8">Add your first block to begin. You can choose from text, interactive calculators, quizzes, and more.</p>
      
      <div className="flex flex-col sm:flex-row gap-3 w-full">
        <button 
          onClick={() => addBlock('rich-text')}
          className="flex-1 py-2.5 px-4 bg-primary-600 hover:bg-primary-700 text-white font-medium rounded-lg transition-colors focus:ring-4 focus:ring-primary-100 outline-none"
        >
          + Add Text Block
        </button>
        <button 
          onClick={() => addBlock('calculator-emi')}
          className="flex-1 py-2.5 px-4 bg-white hover:bg-surface-50 text-surface-700 font-medium border border-surface-200 rounded-lg transition-colors focus:ring-4 focus:ring-surface-100 outline-none"
        >
          + Add Calculator
        </button>
      </div>
      <p className="mt-6 text-sm text-surface-400">or type <kbd className="px-1.5 py-0.5 bg-surface-100 border border-surface-200 rounded text-surface-600 font-mono text-xs mx-1">/</kbd> to choose a block</p>
    </div>
  );
};
