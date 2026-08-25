import type { ModuleDocument } from '../../types';
import { validateModule } from '../schema/validator';

export const exportModuleToJson = (document: ModuleDocument) => {
  const validation = validateModule(document);
  
  if (!validation.isValid) {
    alert(`Cannot export module. Fix the following errors first:\n\n${validation.errors.join('\n')}`);
    return;
  }

  if (validation.warnings.length > 0) {
    const proceed = window.confirm(`There are warnings:\n\n${validation.warnings.join('\n')}\n\nDo you still want to export?`);
    if (!proceed) return;
  }

  // Generate JSON string
  const jsonString = JSON.stringify(document, null, 2);
  
  // Create a blob and download link
  const blob = new Blob([jsonString], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  
  const a = window.document.createElement('a');
  a.href = url;
  
  // Format filename: module-title-YYYY-MM-DD.json
  const safeTitle = document.title.toLowerCase().replace(/[^a-z0-9]+/g, '-');
  const date = new Date().toISOString().split('T')[0];
  a.download = `${safeTitle}-${date}.json`;
  
  window.document.body.appendChild(a);
  a.click();
  window.document.body.removeChild(a);
  URL.revokeObjectURL(url);
};
