import React from 'react';
import type { QuizTFContent } from './index';

export const QuizTFEditor = ({ content, onChange }: { content: any; onChange: (c: any) => void }) => {
  const data = content as QuizTFContent;

  const updateQuestion = (e: React.ChangeEvent<HTMLInputElement>) => {
    onChange({ ...data, question: e.target.value });
  };

  const updateExplanation = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    onChange({ ...data, explanation: e.target.value });
  };

  return (
    <div className="bg-surface-50 p-6 rounded-xl border border-surface-200 shadow-sm space-y-6">
      <div className="space-y-2">
        <label className="text-sm font-semibold text-surface-700">Statement</label>
        <input 
          type="text" 
          value={data.question}
          onChange={updateQuestion}
          className="w-full p-3 bg-white border border-surface-300 rounded-lg focus:ring-2 focus:ring-primary-500 transition-shadow"
          placeholder="Enter statement here..."
        />
      </div>

      <div className="space-y-3">
        <label className="text-sm font-semibold text-surface-700">Correct Answer</label>
        <div className="flex gap-4">
          <button 
            type="button"
            onClick={() => onChange({ ...data, isTrueCorrect: true })}
            className={`flex-1 p-3 rounded-lg border-2 font-medium transition-colors ${data.isTrueCorrect ? 'border-green-500 bg-green-50 text-green-700' : 'border-surface-200 text-surface-500 hover:border-surface-300'}`}
          >
            True
          </button>
          <button 
            type="button"
            onClick={() => onChange({ ...data, isTrueCorrect: false })}
            className={`flex-1 p-3 rounded-lg border-2 font-medium transition-colors ${!data.isTrueCorrect ? 'border-green-500 bg-green-50 text-green-700' : 'border-surface-200 text-surface-500 hover:border-surface-300'}`}
          >
            False
          </button>
        </div>
      </div>

      <div className="space-y-2 pt-4 border-t border-surface-200">
        <label className="text-sm font-semibold text-surface-700">Explanation</label>
        <textarea 
          value={data.explanation}
          onChange={updateExplanation}
          rows={3}
          className="w-full p-3 bg-white border border-surface-300 rounded-lg focus:ring-2 focus:ring-primary-500 transition-shadow resize-y"
          placeholder="Explain the answer..."
        />
      </div>
    </div>
  );
};
