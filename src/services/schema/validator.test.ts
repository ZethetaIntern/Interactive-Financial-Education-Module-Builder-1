import { describe, it, expect } from 'vitest';
import { validateModule } from './validator';
import { v4 as uuidv4 } from 'uuid';
import type { ModuleDocument } from '../../types';

describe('validateModule', () => {
  const getValidModule = (): ModuleDocument => ({
    moduleId: uuidv4(),
    title: 'Valid Module',
    description: '',
    version: '1.0.0',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    author: 'Test',
    metadata: {},
    blocks: [
      {
        id: uuidv4(),
        type: 'rich-text',
        order: 0,
        content: '<p>Hello</p>',
        settings: { isVisible: true, isLocked: false }
      }
    ]
  });

  it('validates a correct module', () => {
    const result = validateModule(getValidModule());
    expect(result.isValid).toBe(true);
    expect(result.errors.length).toBe(0);
    expect(result.warnings.length).toBe(0);
  });

  it('fails on empty title', () => {
    const data = getValidModule();
    data.title = '';
    const result = validateModule(data);
    expect(result.isValid).toBe(false);
    expect(result.errors[0]).toContain('title');
  });

  it('fails on empty blocks array', () => {
    const data = getValidModule();
    data.blocks = [];
    const result = validateModule(data);
    expect(result.isValid).toBe(false);
    expect(result.errors[0]).toContain('blocks');
  });

  it('fails on duplicate order numbers', () => {
    const data = getValidModule();
    data.blocks.push({
      id: uuidv4(),
      type: 'rich-text',
      order: 0, // Duplicate order
      content: '',
      settings: { isVisible: true, isLocked: false }
    });
    const result = validateModule(data);
    expect(result.isValid).toBe(false);
    expect(result.errors).toContain('Blocks contain duplicate orders');
  });

  it('warns on missing alt text for images', () => {
    const data = getValidModule();
    data.blocks.push({
      id: uuidv4(),
      type: 'image',
      order: 1,
      content: { url: 'img.jpg', alt: '' }, // Missing alt
      settings: { isVisible: true, isLocked: false }
    });
    const result = validateModule(data);
    expect(result.isValid).toBe(true); // Warning doesn't fail validation
    expect(result.warnings[0]).toContain('missing alt text');
  });
});
