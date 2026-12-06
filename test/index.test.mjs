import test from 'node:test';
import assert from 'node:assert/strict';
import * as mod from '../index.mjs';

test('mcp-ts-openai-gemini-schema', async () => {
  assert.equal(mod.toGeminiType({ type: 'object' }).type, 'OBJECT');
});
