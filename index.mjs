export function toGeminiType(schema) {
  const t = String(schema?.type || 'string').toUpperCase();
  return { ...schema, type: t };
}
