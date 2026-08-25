import React from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { motion } from 'framer-motion';
import type { Block, BlockType } from '../../types';
import { blockRegistry } from '../../blocks/registry';
import { useEditorStore } from '../../store';
import { GripVertical, Trash2, Copy, EyeOff, Lock, ChevronUp, ChevronDown } from 'lucide-react';

interface BlockWrapperProps {
  block: Block;
  index: number;
}

export const BlockWrapper: React.FC<BlockWrapperProps> = ({ block, index }) => {
  const selectedBlockId = useEditorStore(state => state.selectedBlockId);
  const selectBlock = useEditorStore(state => state.selectBlock);
  const removeBlock = useEditorStore(state => state.removeBlock);
  const duplicateBlock = useEditorStore(state => state.duplicateBlock);
  const moveBlock = useEditorStore(state => state.moveBlock);
  const addBlock = useEditorStore(state => state.addBlock);
  const updateBlockSettings = useEditorStore(state => state.updateBlockSettings);
  const document = useEditorStore(state => state.document);

  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: block.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  const isSelected = selectedBlockId === block.id;
  const def = blockRegistry[block.type];

  if (!def) return null;

  const totalBlocks = document?.blocks.length || 0;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      ref={setNodeRef}
      style={style}
      className={`relative mb-4 group outline-none
        ${isDragging ? 'z-50 opacity-50' : 'z-10'}
      `}
      onClick={(e) => {
        e.stopPropagation();
        selectBlock(block.id);
      }}
      tabIndex={0}
      onKeyDown={(e) => {
        if (!isSelected) return;
        if (e.altKey && e.key === 'ArrowUp') {
          e.preventDefault();
          if (index > 0) moveBlock(block.id, index - 1);
        } else if (e.altKey && e.key === 'ArrowDown') {
          e.preventDefault();
          if (index < totalBlocks - 1) moveBlock(block.id, index + 1);
        } else if (e.ctrlKey && e.key === 'd') {
          e.preventDefault();
          duplicateBlock(block.id);
        } else if (e.ctrlKey && e.key === 'Backspace') {
          e.preventDefault();
          removeBlock(block.id);
        } else if (e.ctrlKey && e.key === 'l') {
          e.preventDefault();
          updateBlockSettings(block.id, { isLocked: !block.settings.isLocked });
        }
      }}
    >
      {/* Block Toolbar */}
      <div 
        className={`absolute -left-12 top-1/2 -translate-y-1/2 flex flex-col items-center gap-1 transition-opacity duration-200
          ${isSelected || isDragging ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}
        `}
      >
        <button 
          className="p-1.5 text-surface-400 hover:text-surface-800 hover:bg-surface-100 rounded cursor-grab active:cursor-grabbing"
          {...attributes}
          {...listeners}
          aria-label="Drag to reorder"
        >
          <GripVertical className="w-4 h-4" />
        </button>
        <button 
          onClick={(e) => { e.stopPropagation(); addBlock('rich-text', index + 1); }}
          className="w-6 h-6 flex items-center justify-center bg-white border border-surface-200 text-surface-500 rounded-full hover:bg-surface-50 hover:text-primary-600 shadow-sm text-lg font-light"
          title="Add block below"
        >
          +
        </button>
      </div>

      <div 
        className={`rounded-xl border-2 transition-all p-1 bg-white shadow-sm
          ${isSelected 
            ? 'border-primary-500 shadow-[0_0_0_4px_rgba(20,184,166,0.1)]' 
            : 'border-transparent hover:border-surface-200'
          }
          ${block.settings.isLocked ? 'bg-surface-50' : ''}
        `}
      >
        <div className="absolute -top-3 -right-2 flex gap-1 z-20">
          {!block.settings.isVisible && (
            <div className="bg-surface-700 text-white rounded p-1 shadow-sm" title="Hidden from users">
              <EyeOff className="w-3 h-3" />
            </div>
          )}
          {block.settings.isLocked && (
            <div className="bg-surface-700 text-white rounded p-1 shadow-sm" title="Locked">
              <Lock className="w-3 h-3" />
            </div>
          )}
        </div>

        <div className="p-4 rounded-lg bg-white min-h-[100px] relative group/inner">
          <div className="text-xs font-semibold text-surface-400 uppercase tracking-widest mb-3 flex items-center gap-2">
            <def.icon className="w-4 h-4" />
            {def.label}
          </div>
          
          <div className={block.settings.isLocked ? 'pointer-events-none opacity-80' : ''}>
            <def.editor 
              content={block.content} 
              onChange={(newContent) => {
                if (!block.settings.isLocked) {
                  useEditorStore.getState().updateBlockContent(block.id, newContent);
                }
              }} 
            />
          </div>

          {/* Quick Actions overlay */}
          {isSelected && (
            <div className="absolute top-2 right-2 flex items-center gap-1 bg-white shadow-elevated border border-surface-100 rounded-md p-1 z-10 opacity-0 group-hover/inner:opacity-100 transition-opacity">
              <button onClick={(e) => { e.stopPropagation(); if (index > 0) moveBlock(block.id, index - 1); }} className="p-1.5 text-surface-500 hover:bg-surface-100 rounded" title="Move Up (Alt+Up)"><ChevronUp className="w-3.5 h-3.5" /></button>
              <button onClick={(e) => { e.stopPropagation(); if (index < totalBlocks - 1) moveBlock(block.id, index + 1); }} className="p-1.5 text-surface-500 hover:bg-surface-100 rounded" title="Move Down (Alt+Down)"><ChevronDown className="w-3.5 h-3.5" /></button>
              <div className="w-px h-4 bg-surface-200 mx-1" />
              <button onClick={(e) => { e.stopPropagation(); duplicateBlock(block.id); }} className="p-1.5 text-surface-500 hover:bg-surface-100 rounded" title="Duplicate (Ctrl+D)"><Copy className="w-3.5 h-3.5" /></button>
              <button onClick={(e) => { e.stopPropagation(); removeBlock(block.id); }} className="p-1.5 text-red-500 hover:bg-red-50 rounded" title="Delete (Ctrl+Backspace)"><Trash2 className="w-3.5 h-3.5" /></button>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
};
