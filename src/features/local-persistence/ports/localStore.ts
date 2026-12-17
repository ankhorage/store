/** A value returned by a local-store operation, synchronously or asynchronously. */
export type StoreOperation<TResult> = Promise<TResult> | TResult;

/** The normalized failure codes exposed by local key-value stores. */
export type LocalStoreErrorCode = 'read_failed' | 'remove_failed' | 'unavailable' | 'write_failed';

/** A provider-neutral failure that does not expose stored values or provider-specific details. */
export interface LocalStoreError {
  readonly code: LocalStoreErrorCode;
  readonly message: string;
}

/** The result of a local-store operation. */
export type LocalStoreResult<TValue = void> =
  | {
      readonly data: TValue;
      readonly ok: true;
    }
  | {
      readonly error: LocalStoreError;
      readonly ok: false;
    };

/** The provider-neutral execution port for ordinary local key-value persistence. */
export interface LocalStorePort {
  read(key: string): StoreOperation<LocalStoreResult<string | undefined>>;
  remove(key: string): StoreOperation<LocalStoreResult>;
  write(key: string, value: string): StoreOperation<LocalStoreResult>;
}

/** The actual protection and authentication guarantees offered by a protected-store provider. */
export interface ProtectedStorageProtection {
  readonly atRest: 'platform-protected';
  readonly authentication: 'not-required' | 'required' | 'unsupported';
}

/**
 * A separate execution port for small sensitive values.
 *
 * An ordinary local store cannot stand in for this port: composition must select a provider whose
 * declared protection satisfies the consumer's requirement. `unsupported` is an explicit refusal
 * to provide authenticated access, never permission to fall back to ordinary storage.
 */
export interface ProtectedStorePort extends LocalStorePort {
  readonly protection: ProtectedStorageProtection;
}

/** Options for the minimal browser IndexedDB local-store adapter. */
export interface IndexedDbStoreOptions {
  readonly databaseName: string;
  readonly storeName: string;
}
