import type {
  IndexedDbStoreOptions,
  LocalStoreErrorCode,
  LocalStorePort,
  LocalStoreResult,
} from '../ports/localStore.js';

/*** Create a browser IndexedDB adapter without reading browser globals during module evaluation. */
export function createIndexedDbStore(options: IndexedDbStoreOptions): LocalStorePort {
  return {
    read: async (key) =>
      runIndexedDbOperation('read_failed', async () => {
        const store = await openIndexedDbStore(options);
        const value = await requestResult(store.get(key));
        if (typeof value === 'string' || typeof value === 'undefined') return value;
        throw new Error('IndexedDB contains a non-string value.');
      }),
    remove: async (key) =>
      runIndexedDbOperation('remove_failed', async () => {
        const store = await openIndexedDbStore(options, 'readwrite');
        await requestResult(store.delete(key));
      }),
    write: async (key, value) =>
      runIndexedDbOperation('write_failed', async () => {
        const store = await openIndexedDbStore(options, 'readwrite');
        await requestResult(store.put(value, key));
      }),
  };
}

/** Open one transaction-scoped object store after confirming that IndexedDB is available. */
async function openIndexedDbStore(
  options: IndexedDbStoreOptions,
  mode: IDBTransactionMode = 'readonly',
): Promise<IDBObjectStore> {
  if (typeof globalThis.indexedDB === 'undefined') throw new Error('IndexedDB is unavailable.');

  const database = await openDatabase(options);

  return database.transaction(options.storeName, mode).objectStore(options.storeName);
}

/** Open the database and create the configured object store only during the initial upgrade. */
function openDatabase(options: IndexedDbStoreOptions): Promise<IDBDatabase> {
  const request = globalThis.indexedDB.open(options.databaseName, 1);

  return new Promise((resolve, reject) => {
    request.addEventListener('error', () => reject(requestError(request)));
    request.addEventListener('success', () => resolve(request.result));
    request.addEventListener('upgradeneeded', () => {
      if (!request.result.objectStoreNames.contains(options.storeName)) {
        request.result.createObjectStore(options.storeName);
      }
    });
  });
}

/** Resolve one IndexedDB request without trusting values persisted outside this adapter. */
function requestResult(request: IDBRequest): Promise<unknown> {
  return new Promise((resolve, reject) => {
    request.addEventListener('error', () => reject(requestError(request)));
    request.addEventListener('success', () => resolve(request.result));
  });
}

/** Translate nullable IndexedDB request errors into ordinary Error values. */
function requestError(request: IDBRequest): Error {
  return new Error(request.error?.message ?? 'IndexedDB request failed.');
}

/** Normalize provider failures without leaking keys, values, or provider-specific error details. */
async function runIndexedDbOperation<TResult>(
  code: Exclude<LocalStoreErrorCode, 'unavailable'>,
  operation: () => Promise<TResult>,
): Promise<LocalStoreResult<TResult>> {
  try {
    return { data: await operation(), ok: true };
  } catch {
    const unavailable = typeof globalThis.indexedDB === 'undefined';
    return {
      error: {
        code: unavailable ? 'unavailable' : code,
        message: unavailable ? 'IndexedDB is unavailable.' : 'Local persistence operation failed.',
      },
      ok: false,
    };
  }
}
