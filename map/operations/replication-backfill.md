<!-- Generated file — do not edit; regenerated with the SDK. -->

# ReplicationBackfill — operations

Accessor: `client.replicationBackfill` · Source: `src/resources/replication-backfill.ts` · 3 operations · Request and error types: namespace `ReplicationBackfill`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ecr`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### listReplicationBackfills

- **Signature**: `listReplicationBackfills(request: ReplicationBackfill.ListReplicationBackfillsRequestParams, options?: RequestOptions): ApiPromise<undefined, ReplicationBackfill.ListReplicationBackfillsError>`
- **Wire**: `POST /#ListReplicationBackfills`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEcrError` with `kind: "api"`, an instance of `ReplicationBackfill.ListReplicationBackfillsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ReplicationBackfill.ListReplicationBackfillsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAmazonElasticContainerRegistryReplicationBackfillApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAmazonElasticContainerRegistryReplicationBackfillApi` | `xAmzTargetAmazonElasticContainerRegistryReplicationBackfillApiSchema` | `src/models/xamz-target-amazon-elastic-container-registry-replication-backfill-api.ts` |

### startReplicationBackfill

- **Signature**: `startReplicationBackfill(request: ReplicationBackfill.StartReplicationBackfillRequestParams, options?: RequestOptions): ApiPromise<undefined, ReplicationBackfill.StartReplicationBackfillError>`
- **Wire**: `POST /#StartReplicationBackfill`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEcrError` with `kind: "api"`, an instance of `ReplicationBackfill.StartReplicationBackfillError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ReplicationBackfill.StartReplicationBackfillRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetStartReplicationBackfill` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetStartReplicationBackfill` | `xAmzTargetStartReplicationBackfillSchema` | `src/models/xamz-target-start-replication-backfill.ts` |

### stopReplicationBackfill

- **Signature**: `stopReplicationBackfill(request: ReplicationBackfill.StopReplicationBackfillRequestParams, options?: RequestOptions): ApiPromise<undefined, ReplicationBackfill.StopReplicationBackfillError>`
- **Wire**: `POST /#StopReplicationBackfill`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEcrError` with `kind: "api"`, an instance of `ReplicationBackfill.StopReplicationBackfillError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ReplicationBackfill.StopReplicationBackfillRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetStopReplicationBackfill` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetStopReplicationBackfill` | `xAmzTargetStopReplicationBackfillSchema` | `src/models/xamz-target-stop-replication-backfill.ts` |

