import * as v from 'valibot';
import { ConfidenceEnum } from './enums';

export const EpochMsSchema = v.pipe(v.number(), v.integer(), v.minValue(0));
export type EpochMs = v.InferOutput<typeof EpochMsSchema>;

export const DateISOSchema = v.pipe(
  v.string(),
  v.regex(/^\d{4}-\d{2}-\d{2}$/, 'Format tanggal harus YYYY-MM-DD')
);
export type DateISO = v.InferOutput<typeof DateISOSchema>;

export const DateTimeISOSchema = v.pipe(
  v.string(),
  v.regex(
    /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:Z|[+-]\d{2}:\d{2})$/,
    'Format tanggal harus ISO 8601 UTC'
  )
);
export type DateTimeISO = v.InferOutput<typeof DateTimeISOSchema>;

export const UuidSchema = v.pipe(
  v.string(),
  v.regex(
    /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i,
    'Format UUID v4 tidak valid'
  )
);
export type Uuid = v.InferOutput<typeof UuidSchema>;

export const SourceRefSchema = v.object({
  title: v.string(),
  url: v.nullable(v.string()),
  accessed_at: v.nullable(DateISOSchema),
  publisher: v.optional(v.string()),
  research_anchor: v.optional(v.string()),
});
export type SourceRef = v.InferOutput<typeof SourceRefSchema>;

export const VerificationMetaSchema = v.object({
  confidence: v.picklist(ConfidenceEnum),
  last_verified: DateISOSchema,
  sources: v.array(SourceRefSchema),
});
export type VerificationMeta = v.InferOutput<typeof VerificationMetaSchema>;

export const FigureRefSchema = v.object({
  svg_path: v.string(),
  alt: v.string(),
});
export type FigureRef = v.InferOutput<typeof FigureRefSchema>;

export type HtmlString = string;
export type Rich = string;

