import React from 'react';
import { v4 as uuidv4 } from 'uuid';
import { Plus, Trash2, CheckSquare, Square } from 'lucide-react';
import type { ProgressContent } from './index';

export const ProgressEditor = ({ content, onChange }: { content: any; onChange: (c: any) => void }) => {
  const data = content as ProgressContent;

  const updateStepLabel = (id: string, label: string) => {
    onChange({
      ...data,
      steps: data.steps.map(step => step.id === id ? { ...step, label } : step)
    });
  };

  const toggleStepCompleted = (id: string) => {
    onChange({
      ...data,
      steps: data.steps.map(step => step.id === id ? { ...step, isCompleted: !step.isCompleted } : step)
    });
  };

  const addStep = () => {
    onChange({
      ...data,
      steps: [...data.steps, { id: uuidv4(), label: 'New Step', isCompleted: false }]
    });
  };

  const removeStep = (id: string) => {
    onChange({
      ...data,
      steps: data.steps.filter(step => step.id !== id)
    });
  };

  return (
    <div className="bg-surface-50 p-6 rounded-xl border border-surface-200 shadow-sm space-y-4">
      <div className="text-sm font-semibold text-surface-700">Steps</div>
      <div className="space-y-3">
        {data.steps.map((step) => (
          <div key={step.id} className="flex items-center gap-3 bg-white p-3 border border-surface-200 rounded-lg">
            <button 
              type="button"
              onClick={() => toggleStepCompleted(step.id)}
              className="text-surface-400 hover:text-primary-600 transition-colors"
            >
              {step.isCompleted ? <CheckSquare className="w-5 h-5 text-primary-600" /> : <Square className="w-5 h-5" />}
            </button>
            <input 
              type="text" 
              value={step.label}
              onChange={(e) => updateStepLabel(step.id, e.target.value)}
              className="flex-1 p-2 bg-transparent border-none focus:ring-2 focus:ring-primary-500 rounded outline-none"
              placeholder="Step Label"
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
      </div>
      <button 
        type="button"
        onClick={addStep}
        className="flex items-center gap-2 text-sm font-medium text-primary-600 hover:text-primary-700 px-2 py-1 rounded hover:bg-primary-50 transition-colors"
      >
        <Plus className="w-4 h-4" /> Add Step
      </button>
    </div>
  );
};
