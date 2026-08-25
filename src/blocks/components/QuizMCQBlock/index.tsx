import { HelpCircle } from 'lucide-react';
import type { BlockDefinition } from '../../registry';
import { QuizMCQEditor } from './editor';
import { QuizMCQRenderer } from './renderer';
import { QuizMCQSettings } from './settings';

export type MCQOption = {
  id: string;
  text: string;
};

export type QuizMCQContent = {
  question: string;
  options: MCQOption[];
  correctAnswerId: string | null;
  explanation: string;
};

export const defaultQuizMCQContent: QuizMCQContent = {
  question: 'What is the primary function of...?',
  options: [
    { id: '1', text: 'Option A' },
    { id: '2', text: 'Option B' },
    { id: '3', text: 'Option C' },
    { id: '4', text: 'Option D' },
  ],
  correctAnswerId: '1',
  explanation: 'Option A is correct because...',
};

export const quizMCQBlock: BlockDefinition = {
  type: 'quiz-mcq',
  label: 'Multiple Choice Quiz',
  description: 'Add a multiple choice question with one correct answer.',
  keywords: ['quiz', 'test', 'question', 'mcq', 'multiple choice'],
  defaultContent: defaultQuizMCQContent,
  icon: HelpCircle,
  editor: QuizMCQEditor,
  renderer: QuizMCQRenderer,
  settings: QuizMCQSettings,
};
