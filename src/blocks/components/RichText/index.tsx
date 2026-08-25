import { Type } from 'lucide-react';
import type { BlockDefinition } from '../../registry';
import { TipTapEditor } from './TipTapEditor';

const RichTextEditor = ({ content, onChange }: { content: unknown; onChange: (c: unknown) => void }) => {
  return <TipTapEditor content={content} onChange={onChange} />;
};

const RichTextRenderer = ({ content }: { content: unknown }) => {
  // In a real app we'd sanitize this HTML, but this works for preview
  const html = (content as any)?.html || '';
  return <div className="prose prose-sm sm:prose-base max-w-none text-surface-800" dangerouslySetInnerHTML={{ __html: html }} />;
};

const RichTextSettings = () => {
  return (
    <div className="text-sm text-surface-500 p-4 border border-surface-200 rounded-lg bg-surface-50">
      Text blocks can be formatted using the floating toolbar when editing.
    </div>
  );
};

export const richTextBlock: BlockDefinition = {
  type: 'rich-text',
  label: 'Rich Text',
  description: 'Add formatted text, headings, and lists.',
  keywords: ['text', 'paragraph', 'heading', 'list', 'type'],
  defaultContent: { html: '', json: null, text: '' },
  icon: Type,
  editor: RichTextEditor,
  renderer: RichTextRenderer,
  settings: RichTextSettings,
};
