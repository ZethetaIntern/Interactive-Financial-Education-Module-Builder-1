import React from 'react';
import { Code2 } from 'lucide-react';
import type { BlockDefinition } from '../../registry';
import { CodeEditor } from './editor';
import { CodeRenderer } from './renderer';
import { CodeSettings } from './settings';

export type CodeContent = {
  language: string;
  code: string;
};

export const defaultCodeContent: CodeContent = {
  language: 'javascript',
  code: 'console.log("Hello, world!");',
};

export const codeBlock: BlockDefinition = {
  type: 'code',
  label: 'Code Snippet',
  description: 'Add a formatted code snippet.',
  keywords: ['code', 'snippet', 'programming', 'script'],
  defaultContent: defaultCodeContent,
  icon: Code2,
  editor: CodeEditor,
  renderer: CodeRenderer,
  settings: CodeSettings,
};
