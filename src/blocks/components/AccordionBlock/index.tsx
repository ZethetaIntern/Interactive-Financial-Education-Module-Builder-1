import { ListCollapse } from 'lucide-react';
import type { BlockDefinition } from '../../registry';
import { AccordionEditor } from './editor';
import { AccordionRenderer } from './renderer';
import { AccordionSettings } from './settings';

export type AccordionItem = {
  id: string;
  title: string;
  content: string;
};

export type AccordionContent = {
  items: AccordionItem[];
};

export const defaultAccordionContent: AccordionContent = {
  items: [
    { id: '1', title: 'Section 1', content: 'Content for section 1...' },
  ],
};

export const accordionBlock: BlockDefinition = {
  type: 'accordion',
  label: 'Accordion',
  description: 'Add collapsible content sections.',
  keywords: ['accordion', 'collapse', 'expand', 'list'],
  defaultContent: defaultAccordionContent,
  icon: ListCollapse,
  editor: AccordionEditor,
  renderer: AccordionRenderer,
  settings: AccordionSettings,
};
