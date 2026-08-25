export type BlockType = 
  | 'rich-text'
  | 'image'
  | 'video'
  | 'quiz-mcq'
  | 'quiz-tf'
  | 'calculator-emi'
  | 'calculator-sip'
  | 'calculator-compound'
  | 'callout'
  | 'divider'
  | 'accordion'
  | 'progress'
  | 'badge'
  | 'code'
  | 'animated-explainer';

export interface Settings {
  isVisible: boolean;
  isLocked: boolean;
  customCss?: string;
  [key: string]: unknown;
}

export interface Block {
  id: string;
  type: BlockType;
  order: number;
  content: unknown;
  settings: Settings;
}

export interface ModuleDocument {
  moduleId: string;
  title: string;
  description: string;
  version: string;
  createdAt: string;
  updatedAt: string;
  author: string;
  metadata: Record<string, unknown>;
  blocks: Block[];
  quizConfig?: Record<string, unknown>;
}
