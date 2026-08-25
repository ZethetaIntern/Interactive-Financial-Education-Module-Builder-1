import React from 'react';
import { v4 as uuidv4 } from 'uuid';
import { CheckCircle2, Circle, Trash2, Plus } from 'lucide-react';
import type { QuizMCQContent } from './index';

export const QuizMCQEditor = ({ content, onChange }: { content: any; onChange: (c: any) => void }) => {
  const data = content as QuizMCQContent;

  const updateQuestion = (e: React.ChangeEvent<HTMLInputElement>) => {
    onChange({ ...data, question: e.target.value });
  };

  const updateExplanation = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    onChange({ ...data, explanation: e.target.value });
  };

  const updateOptionText = (id: string, text: string) => {
    onChange({
      ...data,
      options: data.options.map(opt => opt.id === id ? { ...opt, text } : opt)
    });
  };

  const addOption = () => {
    onChange({
      ...data,
      options: [...data.options, { id: uuidv4(), text: 'New Option' }]
    });
  };

  const removeOption = (id: string) => {
    const newOptions = data.options.filter(opt => opt.id !== id);
    const newCorrect = data.correctAnswerId === id ? null : data.correctAnswerId;
    onChange({ ...data, options: newOptions, correctAnswerId: newCorrect });
  };

  const setCorrectAnswer = (id: string) => {
    onChange({ ...data, correctAnswerId: id });
  };

  return (
    <div className="bg-surface-50 p-6 rounded-xl border border-surface-200 shadow-sm space-y-6">
      <div className="space-y-2">
        <label className="text-sm font-semibold text-surface-700">Question</label>
        <input 
          type="text" 
          value={data.question}
          onChange={updateQuestion}
          className="w-full p-3 bg-white border border-surface-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-shadow"
          placeholder="Enter question text here..."
        />
      </div>

      <div className="space-y-3">
        <label className="text-sm font-semibold text-surface-700">Options (Select the correct one)</label>
        {data.options.map((opt, i) => (
          <div key={opt.id} className="flex items-center gap-3">
            <button 
              type="button"
              onClick={() => setCorrectAnswer(opt.id)}
              className={`p-1 flex-shrink-0 transition-colors ${data.correctAnswerId === opt.id ? 'text-green-600' : 'text-surface-400 hover:text-surface-600'}`}
              title="Mark as correct"
            >
              {data.correctAnswerId === opt.id ? <CheckCircle2 className="w-6 h-6" /> : <Circle className="w-6 h-6" />}
            </button>
            <input 
              type="text"
              value={opt.text}
              onChange={(e) => updateOptionText(opt.id, e.target.value)}
              className={`flex-1 p-2 bg-white border rounded-lg focus:ring-2 focus:ring-primary-500 transition-shadow ${data.correctAnswerId === opt.id ? 'border-green-300 bg-green-50' : 'border-surface-300'}`}
              placeholder={`Option ${i + 1}`}
            />
            <button 
              type="button"
              onClick={() => removeOption(opt.id)}
              disabled={data.options.length <= 2}
              className="p-2 text-surface-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Trash2 className="w-5 h-5" />
            </button>
          </div>
        ))}
        <button 
          type="button"
          onClick={addOption}
          className="flex items-center gap-2 text-sm font-medium text-primary-600 hover:text-primary-700 mt-2 px-2 py-1 rounded hover:bg-primary-50 transition-colors"
        >
          <Plus className="w-4 h-4" /> Add Option
        </button>
      </div>

      <div className="space-y-2 pt-4 border-t border-surface-200">
        <label className="text-sm font-semibold text-surface-700">Explanation (Shown after answering)</label>
        <textarea 
          value={data.explanation}
          onChange={updateExplanation}
          rows={3}
          className="w-full p-3 bg-white border border-surface-300 rounded-lg focus:ring-2 focus:ring-primary-500 transition-shadow resize-y"
          placeholder="Explain why the correct answer is correct..."
        />
      </div>
    </div>
  );
};
