import React from 'react';
import { useEditor, EditorContent } from '@tiptap/react';
import { BubbleMenu } from '@tiptap/react/menus';
import StarterKit from '@tiptap/starter-kit';
import Underline from '@tiptap/extension-underline';
import Link from '@tiptap/extension-link';
import Placeholder from '@tiptap/extension-placeholder';
import { 
  Bold, Italic, Underline as UnderlineIcon, Strikethrough, 
  Heading1, Heading2, Heading3, Heading4, 
  List, ListOrdered, Quote, Code, Link as LinkIcon 
} from 'lucide-react';

import { useEditorStore } from '../../../store';
import SlashCommand from './SlashCommand';
import { suggestion } from './suggestion';

interface TipTapEditorProps {
  content: unknown;
  onChange: (content: unknown) => void;
  isReadOnly?: boolean;
}

export const TipTapEditor: React.FC<TipTapEditorProps> = ({ content, onChange, isReadOnly = false }) => {
  const addBlock = useEditorStore(state => state.addBlock);

  const saveSnapshot = useEditorStore(state => state.saveSnapshot);
  const isTypingRef = React.useRef(false);
  const debounceTimeoutRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);

  const editor = useEditor({
    extensions: [
      StarterKit,
      Underline,
      Link.configure({
        openOnClick: false,
        HTMLAttributes: {
          class: 'text-primary-600 underline underline-offset-2',
        },
      }),
      Placeholder.configure({
        placeholder: "Type '/' for commands or start writing...",
      }),
      SlashCommand.configure({
        suggestion: suggestion(addBlock),
      }),
    ],
    content: (content as any)?.html || (typeof content === 'string' ? content : ''),
    editable: !isReadOnly,
    onUpdate: ({ editor }) => {
      if (!isTypingRef.current) {
        saveSnapshot();
        isTypingRef.current = true;
      }
      
      if (debounceTimeoutRef.current) clearTimeout(debounceTimeoutRef.current);
      debounceTimeoutRef.current = setTimeout(() => {
        isTypingRef.current = false;
      }, 500);

      onChange({ html: editor.getHTML(), json: editor.getJSON(), text: editor.getText() });
    },
    editorProps: {
      attributes: {
        class: 'prose prose-sm sm:prose-base focus:outline-none max-w-none text-surface-800',
      },
    },
  });

  if (!editor) {
    return null;
  }

  const toggleLink = () => {
    const previousUrl = editor.getAttributes('link').href;
    if (previousUrl) {
      editor.chain().focus().extendMarkRange('link').unsetLink().run();
      return;
    }
    const url = window.prompt('URL', '');
    if (url === null) return; // cancelled
    if (url === '') {
      editor.chain().focus().extendMarkRange('link').unsetLink().run();
      return;
    }
    editor.chain().focus().extendMarkRange('link').setLink({ href: url }).run();
  };

  return (
    <div className="tiptap-container w-full">
      {editor && (
        <BubbleMenu editor={editor} className="flex bg-white shadow-elevated rounded-lg border border-surface-200 overflow-hidden divide-x divide-surface-100">
          <div className="flex px-1 items-center">
            <MenuButton onClick={() => editor.chain().focus().toggleBold().run()} isActive={editor.isActive('bold')}><Bold className="w-4 h-4" /></MenuButton>
            <MenuButton onClick={() => editor.chain().focus().toggleItalic().run()} isActive={editor.isActive('italic')}><Italic className="w-4 h-4" /></MenuButton>
            <MenuButton onClick={() => editor.chain().focus().toggleUnderline().run()} isActive={editor.isActive('underline')}><UnderlineIcon className="w-4 h-4" /></MenuButton>
            <MenuButton onClick={() => editor.chain().focus().toggleStrike().run()} isActive={editor.isActive('strike')}><Strikethrough className="w-4 h-4" /></MenuButton>
            <MenuButton onClick={() => editor.chain().focus().toggleCode().run()} isActive={editor.isActive('code')}><Code className="w-4 h-4" /></MenuButton>
            <MenuButton onClick={toggleLink} isActive={editor.isActive('link')}><LinkIcon className="w-4 h-4" /></MenuButton>
          </div>
          <div className="flex px-1 items-center">
            <MenuButton onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()} isActive={editor.isActive('heading', { level: 1 })}><Heading1 className="w-4 h-4" /></MenuButton>
            <MenuButton onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()} isActive={editor.isActive('heading', { level: 2 })}><Heading2 className="w-4 h-4" /></MenuButton>
            <MenuButton onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()} isActive={editor.isActive('heading', { level: 3 })}><Heading3 className="w-4 h-4" /></MenuButton>
            <MenuButton onClick={() => editor.chain().focus().toggleHeading({ level: 4 }).run()} isActive={editor.isActive('heading', { level: 4 })}><Heading4 className="w-4 h-4" /></MenuButton>
          </div>
          <div className="flex px-1 items-center">
            <MenuButton onClick={() => editor.chain().focus().toggleBulletList().run()} isActive={editor.isActive('bulletList')}><List className="w-4 h-4" /></MenuButton>
            <MenuButton onClick={() => editor.chain().focus().toggleOrderedList().run()} isActive={editor.isActive('orderedList')}><ListOrdered className="w-4 h-4" /></MenuButton>
            <MenuButton onClick={() => editor.chain().focus().toggleBlockquote().run()} isActive={editor.isActive('blockquote')}><Quote className="w-4 h-4" /></MenuButton>
          </div>
        </BubbleMenu>
      )}
      
      <EditorContent editor={editor} className="min-h-[2rem]" />
    </div>
  );
};

const MenuButton = ({ onClick, isActive, children }: { onClick: () => void, isActive: boolean, children: React.ReactNode }) => (
  <button
    onClick={onClick}
    className={`p-1.5 m-0.5 rounded transition-colors ${isActive ? 'bg-primary-100 text-primary-700' : 'text-surface-600 hover:bg-surface-100 hover:text-surface-900'}`}
    type="button"
  >
    {children}
  </button>
);
