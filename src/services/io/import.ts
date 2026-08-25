import { v4 as uuidv4 } from 'uuid';
import type { ModuleDocument } from '../../types';
import { validateModule } from '../schema/validator';
import { migrateModule } from '../schema/migrator';

export const importModuleFromJson = async (file: File): Promise<ModuleDocument> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    
    reader.onload = (e) => {
      try {
        const content = e.target?.result as string;
        let data = JSON.parse(content);
        
        // 1. Migrate if needed
        data = migrateModule(data);
        
        // 2. Validate
        const validation = validateModule(data);
        if (!validation.isValid) {
          reject(new Error(`Invalid module structure:\n${validation.errors.join('\n')}`));
          return;
        }
        
        // 3. Regenerate UUIDs to prevent ID collisions
        const doc = data as ModuleDocument;
        doc.moduleId = uuidv4();
        doc.blocks = doc.blocks.map(block => ({
          ...block,
          id: uuidv4()
        }));
        
        resolve(doc);
      } catch (error) {
        reject(new Error("Failed to parse JSON file. The file might be corrupted."));
      }
    };
    
    reader.onerror = () => reject(new Error("Failed to read file"));
    reader.readAsText(file);
  });
};
