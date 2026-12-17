# Public API

## createIndexedDbStore

Kind: `function`
Module: `src/features/local-persistence/adapters/createIndexedDbStore.ts`
Source: `src/features/local-persistence/adapters/createIndexedDbStore.ts:9:1`

Create a browser IndexedDB adapter without reading browser globals during module evaluation.

### Signatures

- `(options: IndexedDbStoreOptions) => LocalStorePort`
  - options: `IndexedDbStoreOptions`
  - returns: `LocalStorePort`

## createMemoryStore

Kind: `function`
Module: `src/features/local-persistence/adapters/createMemoryStore.ts`
Source: `src/features/local-persistence/adapters/createMemoryStore.ts:4:1`

Create an ordinary synchronous in-memory store for local composition and tests.

### Signatures

- `() => LocalStorePort`
  - returns: `LocalStorePort`

## IndexedDbStoreOptions

Kind: `type`
Module: `src/features/local-persistence/ports/localStore.ts`
Source: `src/features/local-persistence/ports/localStore.ts:49:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| databaseName | property | `string` | yes |  |
| storeName | property | `string` | yes |  |

## LocalStoreError

Kind: `type`
Module: `src/features/local-persistence/ports/localStore.ts`
Source: `src/features/local-persistence/ports/localStore.ts:8:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| code | property | `LocalStoreErrorCode` | yes |  |
| message | property | `string` | yes |  |

## LocalStoreErrorCode

Kind: `unknown`
Module: `src/features/local-persistence/ports/localStore.ts`
Source: `src/features/local-persistence/ports/localStore.ts:5:1`

## LocalStorePort

Kind: `type`
Module: `src/features/local-persistence/ports/localStore.ts`
Source: `src/features/local-persistence/ports/localStore.ts:25:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| read | method | `(key: string) => StoreOperation<LocalStoreResult<string \| undefined>>` | yes |  |
| remove | method | `(key: string) => StoreOperation<LocalStoreResult>` | yes |  |
| write | method | `(key: string, value: string) => StoreOperation<LocalStoreResult>` | yes |  |

## LocalStoreResult

Kind: `unknown`
Module: `src/features/local-persistence/ports/localStore.ts`
Source: `src/features/local-persistence/ports/localStore.ts:14:1`

## ProtectedStorageProtection

Kind: `type`
Module: `src/features/local-persistence/ports/localStore.ts`
Source: `src/features/local-persistence/ports/localStore.ts:32:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| atRest | property | `"platform-protected"` | yes |  |
| authentication | property | `"not-required" \| "required" \| "unsupported"` | yes |  |

## ProtectedStorePort

Kind: `type`
Module: `src/features/local-persistence/ports/localStore.ts`
Source: `src/features/local-persistence/ports/localStore.ts:44:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| protection | property | `ProtectedStorageProtection` | yes |  |
| read | method | `(key: string) => StoreOperation<LocalStoreResult<string \| undefined>>` | yes |  |
| remove | method | `(key: string) => StoreOperation<LocalStoreResult>` | yes |  |
| write | method | `(key: string, value: string) => StoreOperation<LocalStoreResult>` | yes |  |

## StoreOperation

Kind: `unknown`
Module: `src/features/local-persistence/ports/localStore.ts`
Source: `src/features/local-persistence/ports/localStore.ts:2:1`
