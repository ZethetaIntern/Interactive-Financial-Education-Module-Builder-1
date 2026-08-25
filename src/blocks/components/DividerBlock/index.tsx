import React from 'react';
import { Minus } from 'lucide-react';
import type { BlockDefinition } from '../../registry';

interface DividerContent {
  style: 'solid' | 'dashed' | 'dotted' | 'decorative';
  spacing: 'compact' | 'normal' | 'spacious';
}

const DividerEditor = ({ content }: { content: unknown }) => {
  const data = content as DividerContent;
  
  const getPadding = () => {
    switch(data.spacing) {
      case 'compact': return 'py-2';
      case 'spacious': return 'py-12';
      default: return 'py-6';
    }
  };

  const getStyle = () => {
    switch(data.style) {
      case 'dashed': return 'border-dashed';
      case 'dotted': return 'border-dotted';
      case 'decorative': return 'border-double border-[3px]';
      default: return 'border-solid';
    }
  };

  return (
    <div className={`w-full ${getPadding()}`}>
      <hr className={`border-surface-200 ${getStyle()}`} />
    </div>
  );
};

const DividerSettings = () => {
  return <div className="text-sm text-surface-500">Divider settings</div>;
};

export const dividerBlock: BlockDefinition = {
  type: 'divider',
  label: 'Divider',
  description: 'Visually separate content.',
  keywords: ['line', 'separator', 'hr'],
  defaultContent: { style: 'solid', spacing: 'normal' },
  icon: Minus,
  editor: DividerEditor,
  renderer: DividerEditor,
  settings: DividerSettings,
};
