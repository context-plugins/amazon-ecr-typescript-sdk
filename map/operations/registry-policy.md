<!-- Generated file — do not edit; regenerated with the SDK. -->

# RegistryPolicy — operations

Accessor: `client.registryPolicy` · Source: `src/resources/registry-policy.ts` · 3 operations · Request and error types: namespace `RegistryPolicy`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ecr`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deleteRegistryPolicy

- **Signature**: `deleteRegistryPolicy(request: RegistryPolicy.DeleteRegistryPolicyRequest, options?: RequestOptions): ApiPromise<undefined, RegistryPolicy.DeleteRegistryPolicyError>`
- **Wire**: `POST /#DeleteRegistryPolicy`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEcrError` with `kind: "api"`, an instance of `RegistryPolicy.DeleteRegistryPolicyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RegistryPolicy.DeleteRegistryPolicyRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAmazonElasticContainerRegistryRegistryPolicyApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAmazonElasticContainerRegistryRegistryPolicyApi` | `xAmzTargetAmazonElasticContainerRegistryRegistryPolicyApiSchema` | `src/models/xamz-target-amazon-elastic-container-registry-registry-policy-api.ts` |

### getRegistryPolicy

- **Signature**: `getRegistryPolicy(request: RegistryPolicy.GetRegistryPolicyRequest, options?: RequestOptions): ApiPromise<undefined, RegistryPolicy.GetRegistryPolicyError>`
- **Wire**: `POST /#GetRegistryPolicy`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEcrError` with `kind: "api"`, an instance of `RegistryPolicy.GetRegistryPolicyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RegistryPolicy.GetRegistryPolicyRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetRegistryPolicy` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetRegistryPolicy` | `xAmzTargetGetRegistryPolicySchema` | `src/models/xamz-target-get-registry-policy.ts` |

### putRegistryPolicy

- **Signature**: `putRegistryPolicy(request: RegistryPolicy.PutRegistryPolicyRequestParams, options?: RequestOptions): ApiPromise<undefined, RegistryPolicy.PutRegistryPolicyError>`
- **Wire**: `POST /#PutRegistryPolicy`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEcrError` with `kind: "api"`, an instance of `RegistryPolicy.PutRegistryPolicyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RegistryPolicy.PutRegistryPolicyRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetPutRegistryPolicy` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetPutRegistryPolicy` | `xAmzTargetPutRegistryPolicySchema` | `src/models/xamz-target-put-registry-policy.ts` |

