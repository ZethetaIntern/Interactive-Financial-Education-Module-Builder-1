import React from 'react';
import { v4 as uuidv4 } from 'uuid';
import { Plus, Trash2, GripVertical } from 'lucide-react';
import type { AnimatedExplainerContent } from './index';

export const AnimatedExplainerEditor = ({ content, onChange }: { content: any; onChange: (c: any) => void }) => {
  const data = content as AnimatedExplainerContent;

  const updateTitle = (e: React.ChangeEvent<HTMLInputElement>) => {
    onChange({ ...data, title: e.target.value });
  };

  const updateStyle = (style: 'fade' | 'slide' | 'scale') => {
    onChange({ ...data, animationStyle: style });
  };

  const updateStepText = (id: string, text: string) => {
    onChange({
      ...data,
      steps: data.steps.map(step => step.id === id ? { ...step, text } : step)
    });
  };

  const addStep = () => {
    onChange({
      ...data,
      steps: [...data.steps, { id: uuidv4(), text: 'New step...' }]
    });
  };

  const removeStep = (id: string) => {
    onChange({
      ...data,
      steps: data.steps.filter(step => step.id !== id)
    });
  };

  return (
    <div className="bg-surface-50 p-6 rounded-xl border border-surface-200 shadow-sm space-y-6">
      <div className="space-y-2">
        <label className="text-sm font-semibold text-surface-700">Explainer Title</label>
        <input 
          type="text" 
          value={data.title}
          onChange={updateTitle}
          className="w-full p-3 bg-white border border-surface-300 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none"
        />
      </div>

      <div className="space-y-2">
        <label className="text-sm font-semibold text-surface-700">Animation Style</label>
        <div className="flex gap-2">
          {['fade', 'slide', 'scale'].map(style => (
            <button
              key={style}
              type="button"
              onClick={() => updateStyle(style as any)}
              className={`flex-1 p-2 capitalize font-medium rounded border-2 transition-colors ${data.animationStyle === style ? 'border-primary-500 bg-primary-50 text-primary-700' : 'border-surface-200 text-surface-600 hover:border-surface-300'}`}
            >
              {style}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-3">
        <label className="text-sm font-semibold text-surface-700">Sequence Steps</label>
        {data.steps.map((step, i) => (
          <div key={step.id} className="flex gap-3 items-start bg-white p-3 border border-surface-200 rounded-lg">
            <div className="p-2 text-surface-400 cursor-grab active:cursor-grabbing hidden">
              <GripVertical className="w-4 h-4" />
            </div>
            <span className="bg-surface-100 text-surface-600 text-xs font-bold px-2 py-1 rounded mt-1">
              {i + 1}
            </span>
            <textarea 
              value={step.text}
              onChange={(e) => updateStepText(step.id, e.target.value)}
              className="flex-1 p-2 bg-transparent border border-surface-200 focus:ring-1 focus:ring-primary-500 rounded outline-none resize-y min-h-[60px]"
              placeholder="Step text..."
            />
            <button 
              type="button"
              onClick={() => removeStep(step.id)}
              disabled={data.steps.length <= 1}
              className="p-2 text-surface-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors disabled:opacity-50"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        ))}
        <button 
          type="button"
          onClick={addStep}
          className="flex items-center gap-2 text-sm font-medium text-primary-600 hover:text-primary-700 px-2 py-1 rounded hover:bg-primary-50 transition-colors"
        >
          <Plus className="w-4 h-4" /> Add Step
        </button>
      </div>
    </div>
  );
};
