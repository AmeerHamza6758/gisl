import type { TransformFnParams } from 'class-transformer';

/** Use with @Transform: trims string input, leaves anything else untouched. */
export const trim = ({ value }: TransformFnParams): unknown =>
  typeof value === 'string' ? value.trim() : value;

export const trimLower = ({ value }: TransformFnParams): unknown =>
  typeof value === 'string' ? value.trim().toLowerCase() : value;

export const trimUpper = ({ value }: TransformFnParams): unknown =>
  typeof value === 'string' ? value.trim().toUpperCase() : value;

/**
 * Multipart/query values arrive as strings: "true"/"1"/"on" → true.
 * Reads the raw `obj[key]`: with enableImplicitConversion, `value` has already
 * been coerced by Boolean() and "false" would arrive here as true.
 */
export const toBoolean = ({ obj, key }: TransformFnParams): unknown => {
  const raw: unknown = (obj as Record<string, unknown>)[key];
  if (typeof raw === 'boolean') return raw;
  if (typeof raw === 'string') return ['true', '1', 'on'].includes(raw.toLowerCase());
  return raw;
};
