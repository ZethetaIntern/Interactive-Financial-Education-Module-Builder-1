import React from 'react';
import { Check } from 'lucide-react';
import type { ProgressContent } from './index';

export const ProgressRenderer = ({ content }: { content: any }) => {
  const data = content as ProgressContent;
  
  const completedCount = data.steps.filter(s => s.isCompleted).length;
  const progressPercent = data.steps.length === 0 ? 0 : (completedCount / data.steps.length) * 100;

  return (
    <div className="bg-white border border-surface-200 rounded-xl p-6 md:p-8 space-y-8 shadow-sm">
      <div className="space-y-2">
        <div className="flex justify-between items-end">
          <span className="font-bold text-surface-900 text-lg">Your Progress</span>
          <span className="font-semibold text-primary-600">{Math.round(progressPercent)}%</span>
        </div>
        <div className="h-3 w-full bg-surface-100 rounded-full overflow-hidden">
          <div 
            className="h-full bg-primary-500 rounded-full transition-all duration-500 ease-out"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {data.steps.map((step, index) => (
          <div 
            key={step.id} 
            className={`flex items-start gap-3 p-4 rounded-xl border-2 transition-colors ${step.isCompleted ? 'border-primary-500 bg-primary-50' : 'border-surface-100 bg-white'}`}
          >
            <div className={`flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${step.isCompleted ? 'bg-primary-500 text-white' : 'bg-surface-200 text-surface-600'}`}>
              {step.isCompleted ? <Check className="w-4 h-4" /> : index + 1}
            </div>
            <span className={`font-medium leading-tight pt-0.5 ${step.isCompleted ? 'text-primary-900' : 'text-surface-600'}`}>
              {step.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};
