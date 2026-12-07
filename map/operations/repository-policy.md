<!-- Generated file — do not edit; regenerated with the SDK. -->

# RepositoryPolicy — operations

Accessor: `client.repositoryPolicy` · Source: `src/resources/repository-policy.ts` · 3 operations · Request and error types: namespace `RepositoryPolicy`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ecr`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deleteRepositoryPolicy

- **Signature**: `deleteRepositoryPolicy(request: RepositoryPolicy.DeleteRepositoryPolicyRequestParams, options?: RequestOptions): ApiPromise<undefined, RepositoryPolicy.DeleteRepositoryPolicyError>`
- **Wire**: `POST /#DeleteRepositoryPolicy`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEcrError` with `kind: "api"`, an instance of `RepositoryPolicy.DeleteRepositoryPolicyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RepositoryPolicy.DeleteRepositoryPolicyRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAmazonElasticContainerRegistryRepositoryPolicyApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAmazonElasticContainerRegistryRepositoryPolicyApi` | `xAmzTargetAmazonElasticContainerRegistryRepositoryPolicyApiSchema` | `src/models/xamz-target-amazon-elastic-container-registry-repository-policy-api.ts` |

### getRepositoryPolicy

- **Signature**: `getRepositoryPolicy(request: RepositoryPolicy.GetRepositoryPolicyRequestParams, options?: RequestOptions): ApiPromise<undefined, RepositoryPolicy.GetRepositoryPolicyError>`
- **Wire**: `POST /#GetRepositoryPolicy`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEcrError` with `kind: "api"`, an instance of `RepositoryPolicy.GetRepositoryPolicyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RepositoryPolicy.GetRepositoryPolicyRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetRepositoryPolicy` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetRepositoryPolicy` | `xAmzTargetGetRepositoryPolicySchema` | `src/models/xamz-target-get-repository-policy.ts` |

### setRepositoryPolicy

- **Signature**: `setRepositoryPolicy(request: RepositoryPolicy.SetRepositoryPolicyRequestParams, options?: RequestOptions): ApiPromise<undefined, RepositoryPolicy.SetRepositoryPolicyError>`
- **Wire**: `POST /#SetRepositoryPolicy`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEcrError` with `kind: "api"`, an instance of `RepositoryPolicy.SetRepositoryPolicyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RepositoryPolicy.SetRepositoryPolicyRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetSetRepositoryPolicy` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetSetRepositoryPolicy` | `xAmzTargetSetRepositoryPolicySchema` | `src/models/xamz-target-set-repository-policy.ts` |

