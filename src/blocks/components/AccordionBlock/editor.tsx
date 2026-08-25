
import { v4 as uuidv4 } from 'uuid';
import { Plus, Trash2 } from 'lucide-react';
import type { AccordionContent } from './index';

export const AccordionEditor = ({ content, onChange }: { content: any; onChange: (c: any) => void }) => {
  const data = content as AccordionContent;

  const updateItemTitle = (id: string, title: string) => {
    onChange({
      ...data,
      items: data.items.map(item => item.id === id ? { ...item, title } : item)
    });
  };

  const updateItemContent = (id: string, contentStr: string) => {
    onChange({
      ...data,
      items: data.items.map(item => item.id === id ? { ...item, content: contentStr } : item)
    });
  };

  const addItem = () => {
    onChange({
      ...data,
      items: [...data.items, { id: uuidv4(), title: 'New Section', content: '' }]
    });
  };

  const removeItem = (id: string) => {
    onChange({
      ...data,
      items: data.items.filter(item => item.id !== id)
    });
  };

  return (
    <div className="bg-surface-50 p-6 rounded-xl border border-surface-200 shadow-sm space-y-4">
      <div className="text-sm font-semibold text-surface-700">Accordion Items</div>
      {data.items.map((item) => (
        <div key={item.id} className="p-4 bg-white border border-surface-200 rounded-lg space-y-3 relative">
          <input 
            type="text" 
            value={item.title}
            onChange={(e) => updateItemTitle(item.id, e.target.value)}
            className="w-full p-2 font-medium bg-transparent border-b border-surface-200 focus:border-primary-500 outline-none"
            placeholder="Section Title"
          />
          <textarea 
            value={item.content}
            onChange={(e) => updateItemContent(item.id, e.target.value)}
            className="w-full p-2 bg-surface-50 border border-surface-200 rounded focus:ring-1 focus:ring-primary-500 outline-none resize-y"
            placeholder="Section content..."
            rows={2}
          />
          <button 
            type="button"
            onClick={() => removeItem(item.id)}
            disabled={data.items.length <= 1}
            className="absolute top-2 right-2 p-1.5 text-surface-400 hover:text-red-600 hover:bg-red-50 rounded transition-colors disabled:opacity-50"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      ))}
      <button 
        type="button"
        onClick={addItem}
        className="flex items-center gap-2 text-sm font-medium text-primary-600 hover:text-primary-700 px-2 py-1 rounded hover:bg-primary-50 transition-colors"
      >
        <Plus className="w-4 h-4" /> Add Item
      </button>
    </div>
  );
};
