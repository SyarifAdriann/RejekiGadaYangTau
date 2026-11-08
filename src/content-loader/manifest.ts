import * as v from 'valibot';
import { ContentManifestSchema, type ContentManifest } from '../schema/content';

export class ManifestValidationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'ManifestValidationError';
  }
}

/**
 * Memvalidasi dan mengembalikan objek ContentManifest.
 */
export function validateManifest(data: unknown): ContentManifest {
  const parsed = v.safeParse(ContentManifestSchema, data);
  if (!parsed.success) {
    const errorDetails = parsed.issues.map((i) => i.message).join('; ');
    throw new ManifestValidationError(`Validasi manifest gagal: ${errorDetails}`);
  }
  return parsed.output;
}

