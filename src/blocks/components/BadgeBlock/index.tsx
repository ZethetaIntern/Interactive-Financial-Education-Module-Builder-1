import React from 'react';
import { Award } from 'lucide-react';
import type { BlockDefinition } from '../../registry';
import { BadgeEditor } from './editor';
import { BadgeRenderer } from './renderer';
import { BadgeSettings } from './settings';

export type BadgeContent = {
  title: string;
  description: string;
  icon: string;
  color: 'blue' | 'yellow' | 'purple' | 'green';
};

export const defaultBadgeContent: BadgeContent = {
  title: 'Achievement Unlocked!',
  description: 'You completed this section successfully.',
  icon: 'Trophy',
  color: 'yellow',
};

export const badgeBlock: BlockDefinition = {
  type: 'badge',
  label: 'Achievement Badge',
  description: 'Award a badge or milestone to the learner.',
  keywords: ['badge', 'award', 'achievement', 'milestone', 'trophy'],
  defaultContent: defaultBadgeContent,
  icon: Award,
  editor: BadgeEditor,
  renderer: BadgeRenderer,
  settings: BadgeSettings,
};
