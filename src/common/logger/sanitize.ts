const SENSITIVE_KEYS = new Set([
  'password',
  'passwd',
  'secret',
  'token',
  'accesstoken',
  'refreshtoken',
  'authorization',
  'apikey',
  'jwt',
]);

const REDACTED = '[REDACTED]';

export function sanitize(value: unknown, depth = 0): unknown {
  if (depth > 6 || value == null) {
    return value;
  }

  if (Array.isArray(value)) {
    return value.map((item) => sanitize(item, depth + 1));
  }

  if (typeof value === 'object') {
    const result: Record<string, unknown> = {};
    for (const [key, val] of Object.entries(value as Record<string, unknown>)) {
      result[key] = SENSITIVE_KEYS.has(key.toLowerCase())
        ? REDACTED
        : sanitize(val, depth + 1);
    }
    return result;
  }

  return value;
}

export function sanitizeHeaders(
  headers: Record<string, unknown>,
): Record<string, unknown> {
  const cleaned = { ...headers };
  for (const key of Object.keys(cleaned)) {
    if (
      key.toLowerCase() === 'authorization' ||
      key.toLowerCase() === 'cookie'
    ) {
      cleaned[key] = REDACTED;
    }
  }
  return sanitize(cleaned) as Record<string, unknown>;
}
