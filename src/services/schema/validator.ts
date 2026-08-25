import { z } from 'zod';
import type { ModuleDocument } from '../../types';

export const blockSchema = z.object({
  id: z.string().uuid(),
  type: z.string(),
  order: z.number().int(),
  content: z.unknown(), // Content varies widely per block, we can refine this later if needed
  settings: z.object({
    isVisible: z.boolean(),
    isLocked: z.boolean(),
  }).passthrough(),
});

export const moduleSchema = z.object({
  moduleId: z.string().uuid(),
  title: z.string().min(1, "Module title cannot be empty"),
  description: z.string(),
  version: z.string(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime(),
  author: z.string(),
  metadata: z.record(z.unknown()),
  blocks: z.array(blockSchema).min(1, "Module must contain at least one block"),
});

export type ValidationResult = {
  isValid: boolean;
  errors: string[];
  warnings: string[];
};

export const validateModule = (data: unknown): ValidationResult => {
  const result = moduleSchema.safeParse(data);
  const errors: string[] = [];
  const warnings: string[] = [];

  if (!result.success) {
    return {
      isValid: false,
      errors: result.error.errors.map(e => e.message),
      warnings: [],
    };
  } else {
    const doc = result.data;
    
    // Check for duplicate orders
    const orders = doc.blocks.map(b => b.order);
    if (new Set(orders).size !== orders.length) {
      errors.push("Blocks contain duplicate orders");
    }

    // Check for missing image alt texts (Warnings)
    doc.blocks.forEach((block, index) => {
      if (block.type === 'image') {
        const content = block.content as any;
        if (!content?.alt) {
          warnings.push(`Block ${index + 1} (Image) is missing alt text`);
        }
      }
    });

    if (doc.blocks.length > 50) {
      warnings.push(`Module contains ${doc.blocks.length} blocks, which may impact performance`);
    }
  }

  return {
    isValid: errors.length === 0,
    errors,
    warnings
  };
};
