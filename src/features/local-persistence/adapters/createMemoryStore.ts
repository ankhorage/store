import type { LocalStorePort } from '../ports/localStore.js';

/*** Create an ordinary synchronous in-memory store for local composition and tests. */
export function createMemoryStore(): LocalStorePort {
  const values = new Map<string, string>();

  return {
    read: (key) => ({ data: values.get(key), ok: true }),
    remove: (key) => {
      values.delete(key);
      return { data: undefined, ok: true };
    },
    write: (key, value) => {
      values.set(key, value);
      return { data: undefined, ok: true };
    },
  };
}
