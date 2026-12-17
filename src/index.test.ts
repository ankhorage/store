import { expect, test } from 'bun:test';

import * as entrypoint from './index.js';

test('loads the package entrypoint', () => {
  expect(entrypoint).toBeDefined();
});

test('keeps ordinary values in the synchronous in-memory store', () => {
  const store = entrypoint.createMemoryStore();

  expect(store.read('missing')).toEqual({ data: undefined, ok: true });
  expect(store.write('theme', 'golden')).toEqual({ data: undefined, ok: true });
  expect(store.read('theme')).toEqual({ data: 'golden', ok: true });
  expect(store.remove('theme')).toEqual({ data: undefined, ok: true });
  expect(store.read('theme')).toEqual({ data: undefined, ok: true });
});

test('reports unavailable IndexedDB without accessing browser globals at import time', async () => {
  const store = entrypoint.createIndexedDbStore({
    databaseName: 'store-test',
    storeName: 'values',
  });

  const result = await Promise.resolve(store.read('theme'));

  expect(result).toEqual({
    error: { code: 'unavailable', message: 'IndexedDB is unavailable.' },
    ok: false,
  });
});
