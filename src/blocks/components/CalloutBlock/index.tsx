import React from 'react';
import { AlertCircle, Info, AlertTriangle, Lightbulb, CheckCircle } from 'lucide-react';
import type { BlockDefinition } from '../../registry';

interface CalloutContent {
  variant: 'info' | 'warning' | 'tip' | 'important' | 'danger';
  title: string;
  text: string;
}

const variants = {
  info: { icon: Info, bg: 'bg-blue-50', border: 'border-blue-200', text: 'text-blue-800', iconColor: 'text-blue-500' },
  warning: { icon: AlertTriangle, bg: 'bg-yellow-50', border: 'border-yellow-200', text: 'text-yellow-800', iconColor: 'text-yellow-500' },
  tip: { icon: Lightbulb, bg: 'bg-green-50', border: 'border-green-200', text: 'text-green-800', iconColor: 'text-green-500' },
  important: { icon: AlertCircle, bg: 'bg-purple-50', border: 'border-purple-200', text: 'text-purple-800', iconColor: 'text-purple-500' },
  danger: { icon: AlertCircle, bg: 'bg-red-50', border: 'border-red-200', text: 'text-red-800', iconColor: 'text-red-500' },
};

const CalloutEditor = ({ content, onChange }: { content: unknown; onChange: (c: unknown) => void }) => {
  const data = content as CalloutContent;
  const variantInfo = variants[data.variant] || variants.info;
  const Icon = variantInfo.icon;

  return (
    <div className={`p-4 rounded-xl border ${variantInfo.bg} ${variantInfo.border} flex gap-4`}>
      <Icon className={`w-6 h-6 shrink-0 mt-0.5 ${variantInfo.iconColor}`} />
      <div className="flex-1">
        <input 
          type="text" 
          value={data.title}
          onChange={(e) => onChange({ ...data, title: e.target.value })}
          placeholder="Callout Title"
          className={`w-full bg-transparent font-semibold outline-none ${variantInfo.text} placeholder-opacity-50`}
        />
        <textarea
          value={data.text}
          onChange={(e) => onChange({ ...data, text: e.target.value })}
          placeholder="Callout text..."
          className={`w-full bg-transparent mt-1 outline-none resize-none text-sm ${variantInfo.text} opacity-90 placeholder-opacity-50`}
          rows={2}
        />
      </div>
    </div>
  );
};

const CalloutSettings = ({ settings, onChange }: any) => {
  return (
    <div className="text-sm text-surface-500">
      Callout settings (variant selection to be added).
    </div>
  );
};

export const calloutBlock: BlockDefinition = {
  type: 'callout',
  label: 'Callout',
  description: 'Highlight important information.',
  keywords: ['alert', 'warning', 'info', 'tip', 'important'],
  defaultContent: { variant: 'info', title: 'Note', text: '' },
  icon: Info,
  editor: CalloutEditor,
  renderer: CalloutEditor,
  settings: CalloutSettings,
};
