import type { ModuleDocument } from '../../types';

export const migrateModule = (data: any): ModuleDocument => {
  // If it's already a module document but missing version, assume 1.0.0
  if (!data.version) {
    data.version = '1.0.0';
  }

  // Future migrations would look like:
  // if (data.version === '1.0.0') {
  //   data = migrateV1ToV2(data);
  // }

  return data as ModuleDocument;
};
