import React from 'react';
import { HelpCircle } from 'lucide-react';
import type { BlockDefinition } from '../../registry';
import { QuizTFEditor } from './editor';
import { QuizTFRenderer } from './renderer';
import { QuizTFSettings } from './settings';

export type QuizTFContent = {
  question: string;
  isTrueCorrect: boolean;
  explanation: string;
};

export const defaultQuizTFContent: QuizTFContent = {
  question: 'Is this statement true or false?',
  isTrueCorrect: true,
  explanation: 'This statement is true because...',
};

export const quizTFBlock: BlockDefinition = {
  type: 'quiz-tf',
  label: 'True/False Quiz',
  description: 'Add a true or false question.',
  keywords: ['quiz', 'test', 'question', 'tf', 'true', 'false'],
  defaultContent: defaultQuizTFContent,
  icon: HelpCircle,
  editor: QuizTFEditor,
  renderer: QuizTFRenderer,
  settings: QuizTFSettings,
};
