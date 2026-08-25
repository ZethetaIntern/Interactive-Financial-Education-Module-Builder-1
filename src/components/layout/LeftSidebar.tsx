import React, { useState } from 'react';
import { blockRegistry } from '../../blocks/registry';
import { useEditorStore } from '../../store';
import type { BlockType } from '../../types';
import { Search } from 'lucide-react';

export const LeftSidebar: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const addBlock = useEditorStore(state => state.addBlock);

  const blocks = Object.values(blockRegistry).filter(b => 
    b.label.toLowerCase().includes(searchTerm.toLowerCase()) || 
    b.keywords.some(k => k.includes(searchTerm.toLowerCase()))
  );

  return (
    <aside className="w-64 border-r border-surface-200 bg-white flex flex-col shrink-0">
      <div className="p-4 border-b border-surface-200">
        <h2 className="text-sm font-semibold text-surface-900 mb-3">Add Block</h2>
        <div className="relative">
          <Search className="w-4 h-4 absolute left-3 top-2.5 text-surface-400" />
          <input 
            type="text" 
            placeholder="Search blocks..." 
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-3 py-2 bg-surface-50 border border-surface-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
          />
        </div>
      </div>
      
      <div className="flex-1 overflow-y-auto p-2">
        <div className="grid grid-cols-2 gap-2">
          {blocks.map((block) => (
            <button
              key={block.type}
              onClick={() => addBlock(block.type)}
              className="flex flex-col items-center justify-center p-3 gap-2 rounded-xl border border-surface-100 bg-surface-50 hover:border-primary-300 hover:bg-primary-50 hover:text-primary-700 transition-all group"
            >
              <block.icon className="w-6 h-6 text-surface-500 group-hover:text-primary-600 transition-colors" />
              <span className="text-xs font-medium text-center leading-tight">{block.label}</span>
            </button>
          ))}
        </div>
      </div>
    </aside>
  );
};
