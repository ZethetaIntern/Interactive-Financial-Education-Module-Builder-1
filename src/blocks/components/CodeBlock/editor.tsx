import React from 'react';
import type { CodeContent } from './index';

export const CodeEditor = ({ content, onChange }: { content: any; onChange: (c: any) => void }) => {
  const data = content as CodeContent;

  const updateLanguage = (e: React.ChangeEvent<HTMLSelectElement>) => {
    onChange({ ...data, language: e.target.value });
  };

  const updateCode = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    onChange({ ...data, code: e.target.value });
  };

  return (
    <div className="bg-surface-50 p-4 rounded-xl border border-surface-200 shadow-sm space-y-4">
      <div className="flex justify-between items-center">
        <label className="text-sm font-semibold text-surface-700">Code Snippet</label>
        <select 
          value={data.language}
          onChange={updateLanguage}
          className="p-1.5 text-sm bg-white border border-surface-300 rounded focus:ring-2 focus:ring-primary-500 outline-none"
        >
          <option value="javascript">JavaScript</option>
          <option value="typescript">TypeScript</option>
          <option value="python">Python</option>
          <option value="html">HTML</option>
          <option value="css">CSS</option>
          <option value="json">JSON</option>
          <option value="sql">SQL</option>
          <option value="bash">Bash</option>
        </select>
      </div>

      <textarea 
        value={data.code}
        onChange={updateCode}
        className="w-full p-4 bg-surface-900 text-surface-50 font-mono text-sm rounded-lg focus:ring-2 focus:ring-primary-500 outline-none resize-y min-h-[150px]"
        placeholder="Paste your code here..."
        spellCheck={false}
      />
    </div>
  );
};
