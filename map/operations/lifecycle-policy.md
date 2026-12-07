<!-- Generated file — do not edit; regenerated with the SDK. -->

# LifecyclePolicy — operations

Accessor: `client.lifecyclePolicy` · Source: `src/resources/lifecycle-policy.ts` · 3 operations · Request and error types: namespace `LifecyclePolicy`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ecr`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deleteLifecyclePolicy

- **Signature**: `deleteLifecyclePolicy(request: LifecyclePolicy.DeleteLifecyclePolicyRequestParams, options?: RequestOptions): ApiPromise<undefined, LifecyclePolicy.DeleteLifecyclePolicyError>`
- **Wire**: `POST /#DeleteLifecyclePolicy`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEcrError` with `kind: "api"`, an instance of `LifecyclePolicy.DeleteLifecyclePolicyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LifecyclePolicy.DeleteLifecyclePolicyRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAmazonElasticContainerRegistryLifecyclePolicyApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAmazonElasticContainerRegistryLifecyclePolicyApi` | `xAmzTargetAmazonElasticContainerRegistryLifecyclePolicyApiSchema` | `src/models/xamz-target-amazon-elastic-container-registry-lifecycle-policy-api.ts` |

### getLifecyclePolicy

- **Signature**: `getLifecyclePolicy(request: LifecyclePolicy.GetLifecyclePolicyRequestParams, options?: RequestOptions): ApiPromise<undefined, LifecyclePolicy.GetLifecyclePolicyError>`
- **Wire**: `POST /#GetLifecyclePolicy`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEcrError` with `kind: "api"`, an instance of `LifecyclePolicy.GetLifecyclePolicyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LifecyclePolicy.GetLifecyclePolicyRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetLifecyclePolicy` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetLifecyclePolicy` | `xAmzTargetGetLifecyclePolicySchema` | `src/models/xamz-target-get-lifecycle-policy.ts` |

### putLifecyclePolicy

- **Signature**: `putLifecyclePolicy(request: LifecyclePolicy.PutLifecyclePolicyRequestParams, options?: RequestOptions): ApiPromise<undefined, LifecyclePolicy.PutLifecyclePolicyError>`
- **Wire**: `POST /#PutLifecyclePolicy`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEcrError` with `kind: "api"`, an instance of `LifecyclePolicy.PutLifecyclePolicyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LifecyclePolicy.PutLifecyclePolicyRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetPutLifecyclePolicy` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetPutLifecyclePolicy` | `xAmzTargetPutLifecyclePolicySchema` | `src/models/xamz-target-put-lifecycle-policy.ts` |

