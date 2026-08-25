import React from 'react';
import type { BlockType } from '../../types';
import { richTextBlock } from '../components/RichText';
import { imageBlock } from '../components/ImageBlock';
import { calloutBlock } from '../components/CalloutBlock';
import { dividerBlock } from '../components/DividerBlock';
import { videoBlock } from '../components/VideoBlock';
import { emiBlock } from '../components/EMICalculatorBlock';
import { sipBlock } from '../components/SIPCalculatorBlock';
import { compoundInterestBlock } from '../components/CompoundInterestBlock';

export type BlockDefinition = {
  type: BlockType;
  label: string;
  description: string;
  keywords: string[];
  defaultContent: unknown;
  icon: React.ComponentType<{ className?: string }>;
  editor: React.ComponentType<{ content: unknown; onChange: (content: unknown) => void }>;
  renderer: React.ComponentType<{ content: unknown }>;
  settings: React.ComponentType<{ settings: unknown; onChange: (settings: unknown) => void; content?: unknown; onChangeContent?: (content: unknown) => void; }>;
};

// All blocks are now fully implemented

import { quizMCQBlock } from '../components/QuizMCQBlock';
import { quizTFBlock } from '../components/QuizTFBlock';

import { accordionBlock } from '../components/AccordionBlock';

import { progressBlock } from '../components/ProgressBlock';

import { badgeBlock } from '../components/BadgeBlock';

import { codeBlock } from '../components/CodeBlock';

import { animatedExplainerBlock } from '../components/AnimatedExplainerBlock';

export const blockRegistry: Record<BlockType, BlockDefinition> = {
  'rich-text': richTextBlock,
  'image': imageBlock,
  'video': videoBlock,
  'quiz-mcq': quizMCQBlock,
  'quiz-tf': quizTFBlock,
  'calculator-emi': emiBlock,
  'calculator-sip': sipBlock,
  'calculator-compound': compoundInterestBlock,
  'callout': calloutBlock,
  'divider': dividerBlock,
  'accordion': accordionBlock,
  'progress': progressBlock,
  'badge': badgeBlock,
  'code': codeBlock,
  'animated-explainer': animatedExplainerBlock,
};

export const getBlockDefinition = (type: BlockType): BlockDefinition | undefined => {
  return blockRegistry[type];
};
