import React from 'react';
import type { BadgeContent } from './index';

export const BadgeEditor = ({ content, onChange }: { content: any; onChange: (c: any) => void }) => {
  const data = content as BadgeContent;

  const updateField = (field: keyof BadgeContent, value: string) => {
    onChange({ ...data, [field]: value });
  };

  return (
    <div className="bg-surface-50 p-6 rounded-xl border border-surface-200 shadow-sm space-y-4">
      <div className="space-y-2">
        <label className="text-sm font-semibold text-surface-700">Badge Title</label>
        <input 
          type="text" 
          value={data.title}
          onChange={(e) => updateField('title', e.target.value)}
          className="w-full p-2 bg-white border border-surface-300 rounded focus:ring-2 focus:ring-primary-500 outline-none"
        />
      </div>

      <div className="space-y-2">
        <label className="text-sm font-semibold text-surface-700">Description</label>
        <input 
          type="text" 
          value={data.description}
          onChange={(e) => updateField('description', e.target.value)}
          className="w-full p-2 bg-white border border-surface-300 rounded focus:ring-2 focus:ring-primary-500 outline-none"
        />
      </div>

      <div className="space-y-2">
        <label className="text-sm font-semibold text-surface-700">Color Theme</label>
        <div className="flex gap-2">
          {['yellow', 'blue', 'purple', 'green'].map(color => (
            <button
              key={color}
              type="button"
              onClick={() => updateField('color', color)}
              className={`flex-1 p-2 capitalize font-medium rounded border-2 transition-colors ${data.color === color ? 'border-primary-500 bg-primary-50 text-primary-700' : 'border-surface-200 text-surface-600 hover:border-surface-300'}`}
            >
              {color}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-2">
        <label className="text-sm font-semibold text-surface-700">Icon</label>
        <div className="flex gap-2">
          {['Trophy', 'Star', 'Medal', 'Crown'].map(icon => (
            <button
              key={icon}
              type="button"
              onClick={() => updateField('icon', icon)}
              className={`flex-1 p-2 capitalize font-medium rounded border-2 transition-colors ${data.icon === icon ? 'border-primary-500 bg-primary-50 text-primary-700' : 'border-surface-200 text-surface-600 hover:border-surface-300'}`}
            >
              {icon}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
