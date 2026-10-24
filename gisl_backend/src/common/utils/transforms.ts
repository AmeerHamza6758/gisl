import type { TransformFnParams } from 'class-transformer';

/** Use with @Transform: trims string input, leaves anything else untouched. */
export const trim = ({ value }: TransformFnParams): unknown =>
  typeof value === 'string' ? value.trim() : value;

export const trimLower = ({ value }: TransformFnParams): unknown =>
  typeof value === 'string' ? value.trim().toLowerCase() : value;

export const trimUpper = ({ value }: TransformFnParams): unknown =>
  typeof value === 'string' ? value.trim().toUpperCase() : value;

/**
 * Trims strings. Converts empty strings ("") or explicit nulls to null,
 * while leaving undefined (omitted in partial updates) as undefined.
 */
export const emptyToNull = ({ value }: TransformFnParams): unknown => {
  if (value === undefined) return undefined;
  if (value === null) return null;
  if (typeof value === 'string') {
    const trimmed = value.trim();
    return trimmed.length > 0 ? trimmed : null;
  }
  return value;
};

export const emptyOrIntToNull = ({ value }: TransformFnParams): unknown => {
  if (value === undefined) return undefined;
  if (value === null || value === '') return null;
  const num = Number(value);
  return Number.isInteger(num) ? num : value;
};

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
