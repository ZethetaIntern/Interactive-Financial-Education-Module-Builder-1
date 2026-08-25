import { PlayCircle } from 'lucide-react';
import type { BlockDefinition } from '../../registry';
import { AnimatedExplainerEditor } from './editor';
import { AnimatedExplainerRenderer } from './renderer';
import { AnimatedExplainerSettings } from './settings';

export type ExplainerStep = {
  id: string;
  text: string;
};

export type AnimatedExplainerContent = {
  title: string;
  steps: ExplainerStep[];
  animationStyle: 'fade' | 'slide' | 'scale';
};

export const defaultAnimatedExplainerContent: AnimatedExplainerContent = {
  title: 'How it works',
  steps: [
    { id: '1', text: 'First, we start here...' },
    { id: '2', text: 'Then, this happens...' },
    { id: '3', text: 'Finally, we reach the conclusion.' },
  ],
  animationStyle: 'slide',
};

export const animatedExplainerBlock: BlockDefinition = {
  type: 'animated-explainer',
  label: 'Animated Explainer',
  description: 'Add sequenced text animations to explain concepts.',
  keywords: ['animation', 'explainer', 'sequence', 'slides'],
  defaultContent: defaultAnimatedExplainerContent,
  icon: PlayCircle,
  editor: AnimatedExplainerEditor,
  renderer: AnimatedExplainerRenderer,
  settings: AnimatedExplainerSettings,
};
