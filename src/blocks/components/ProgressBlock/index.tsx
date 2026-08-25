import React from 'react';
import { ListChecks } from 'lucide-react';
import type { BlockDefinition } from '../../registry';
import { ProgressEditor } from './editor';
import { ProgressRenderer } from './renderer';
import { ProgressSettings } from './settings';

export type ProgressStep = {
  id: string;
  label: string;
  isCompleted: boolean;
};

export type ProgressContent = {
  steps: ProgressStep[];
};

export const defaultProgressContent: ProgressContent = {
  steps: [
    { id: '1', label: 'Step 1', isCompleted: true },
    { id: '2', label: 'Step 2', isCompleted: false },
    { id: '3', label: 'Step 3', isCompleted: false },
  ],
};

export const progressBlock: BlockDefinition = {
  type: 'progress',
  label: 'Progress Tracker',
  description: 'Add a visual step-by-step progress tracker.',
  keywords: ['progress', 'steps', 'tracker', 'milestone'],
  defaultContent: defaultProgressContent,
  icon: ListChecks,
  editor: ProgressEditor,
  renderer: ProgressRenderer,
  settings: ProgressSettings,
};
