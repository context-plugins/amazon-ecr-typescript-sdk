<!-- Generated file — do not edit; regenerated with the SDK. -->

# PullTimeUpdateExclusion — operations

Accessor: `client.pullTimeUpdateExclusion` · Source: `src/resources/pull-time-update-exclusion.ts` · 3 operations · Request and error types: namespace `PullTimeUpdateExclusion`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ecr`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deregisterPullTimeUpdateExclusion

- **Signature**: `deregisterPullTimeUpdateExclusion(request: PullTimeUpdateExclusion.DeregisterPullTimeUpdateExclusionRequestParams, options?: RequestOptions): ApiPromise<undefined, PullTimeUpdateExclusion.DeregisterPullTimeUpdateExclusionError>`
- **Wire**: `POST /#DeregisterPullTimeUpdateExclusion`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEcrError` with `kind: "api"`, an instance of `PullTimeUpdateExclusion.DeregisterPullTimeUpdateExclusionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `PullTimeUpdateExclusion.DeregisterPullTimeUpdateExclusionRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAmazonElasticContainerRegistryPullTimeUpdateExclusionApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAmazonElasticContainerRegistryPullTimeUpdateExclusionApi` | `xAmzTargetAmazonElasticContainerRegistryPullTimeUpdateExclusionApiSchema` | `src/models/xamz-target-amazon-elastic-container-registry-pull-time-update-exclusion-api.ts` |

### listPullTimeUpdateExclusions

- **Signature**: `listPullTimeUpdateExclusions(request: PullTimeUpdateExclusion.ListPullTimeUpdateExclusionsRequestParams, options?: RequestOptions): ApiPromise<undefined, PullTimeUpdateExclusion.ListPullTimeUpdateExclusionsError>`
- **Wire**: `POST /#ListPullTimeUpdateExclusions`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEcrError` with `kind: "api"`, an instance of `PullTimeUpdateExclusion.ListPullTimeUpdateExclusionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `PullTimeUpdateExclusion.ListPullTimeUpdateExclusionsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListPullTimeUpdateExclusions` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListPullTimeUpdateExclusions` | `xAmzTargetListPullTimeUpdateExclusionsSchema` | `src/models/xamz-target-list-pull-time-update-exclusions.ts` |

### registerPullTimeUpdateExclusion

- **Signature**: `registerPullTimeUpdateExclusion(request: PullTimeUpdateExclusion.RegisterPullTimeUpdateExclusionRequestParams, options?: RequestOptions): ApiPromise<undefined, PullTimeUpdateExclusion.RegisterPullTimeUpdateExclusionError>`
- **Wire**: `POST /#RegisterPullTimeUpdateExclusion`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEcrError` with `kind: "api"`, an instance of `PullTimeUpdateExclusion.RegisterPullTimeUpdateExclusionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `PullTimeUpdateExclusion.RegisterPullTimeUpdateExclusionRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetRegisterPullTimeUpdateExclusion` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetRegisterPullTimeUpdateExclusion` | `xAmzTargetRegisterPullTimeUpdateExclusionSchema` | `src/models/xamz-target-register-pull-time-update-exclusion.ts` |

