
import type { CodeContent } from './index';

export const CodeRenderer = ({ content }: { content: any }) => {
  const data = content as CodeContent;

  return (
    <div className="relative group rounded-xl overflow-hidden shadow-sm my-4 border border-surface-200">
      <div className="flex items-center justify-between px-4 py-2 bg-surface-800 border-b border-surface-700">
        <div className="flex gap-2">
          <div className="w-3 h-3 rounded-full bg-red-500" />
          <div className="w-3 h-3 rounded-full bg-yellow-500" />
          <div className="w-3 h-3 rounded-full bg-green-500" />
        </div>
        <span className="text-xs font-mono text-surface-400 uppercase tracking-wider">{data.language}</span>
      </div>
      <pre className="p-4 bg-surface-900 text-surface-50 font-mono text-sm overflow-x-auto">
        <code>{data.code}</code>
      </pre>
    </div>
  );
};
