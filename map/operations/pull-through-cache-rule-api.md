<!-- Generated file — do not edit; regenerated with the SDK. -->

# PullThroughCacheRuleApi — operations

Accessor: `client.pullThroughCacheRuleApi` · Source: `src/resources/pull-through-cache-rule-api.ts` · 5 operations · Request and error types: namespace `PullThroughCacheRuleApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ecr`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createPullThroughCacheRule

- **Signature**: `createPullThroughCacheRule(request: PullThroughCacheRuleApi.CreatePullThroughCacheRuleRequestParams, options?: RequestOptions): ApiPromise<undefined, PullThroughCacheRuleApi.CreatePullThroughCacheRuleError>`
- **Wire**: `POST /#CreatePullThroughCacheRule`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEcrError` with `kind: "api"`, an instance of `PullThroughCacheRuleApi.CreatePullThroughCacheRuleError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `PullThroughCacheRuleApi.CreatePullThroughCacheRuleRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAmazonElasticContainerRegistryPullThroughCacheRuleApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAmazonElasticContainerRegistryPullThroughCacheRuleApi` | `xAmzTargetAmazonElasticContainerRegistryPullThroughCacheRuleApiSchema` | `src/models/xamz-target-amazon-elastic-container-registry-pull-through-cache-rule-api.ts` |

### deletePullThroughCacheRule

- **Signature**: `deletePullThroughCacheRule(request: PullThroughCacheRuleApi.DeletePullThroughCacheRuleRequestParams, options?: RequestOptions): ApiPromise<undefined, PullThroughCacheRuleApi.DeletePullThroughCacheRuleError>`
- **Wire**: `POST /#DeletePullThroughCacheRule`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEcrError` with `kind: "api"`, an instance of `PullThroughCacheRuleApi.DeletePullThroughCacheRuleError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `PullThroughCacheRuleApi.DeletePullThroughCacheRuleRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeletePullThroughCacheRule` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeletePullThroughCacheRule` | `xAmzTargetDeletePullThroughCacheRuleSchema` | `src/models/xamz-target-delete-pull-through-cache-rule.ts` |

### describePullThroughCacheRules

- **Signature**: `describePullThroughCacheRules(request: PullThroughCacheRuleApi.DescribePullThroughCacheRulesRequestParams, options?: RequestOptions): ApiPromise<undefined, PullThroughCacheRuleApi.DescribePullThroughCacheRulesError>`
- **Wire**: `POST /#DescribePullThroughCacheRules`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEcrError` with `kind: "api"`, an instance of `PullThroughCacheRuleApi.DescribePullThroughCacheRulesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `PullThroughCacheRuleApi.DescribePullThroughCacheRulesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribePullThroughCacheRules` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribePullThroughCacheRules` | `xAmzTargetDescribePullThroughCacheRulesSchema` | `src/models/xamz-target-describe-pull-through-cache-rules.ts` |

### updatePullThroughCacheRule

- **Signature**: `updatePullThroughCacheRule(request: PullThroughCacheRuleApi.UpdatePullThroughCacheRuleRequestParams, options?: RequestOptions): ApiPromise<undefined, PullThroughCacheRuleApi.UpdatePullThroughCacheRuleError>`
- **Wire**: `POST /#UpdatePullThroughCacheRule`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEcrError` with `kind: "api"`, an instance of `PullThroughCacheRuleApi.UpdatePullThroughCacheRuleError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `PullThroughCacheRuleApi.UpdatePullThroughCacheRuleRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdatePullThroughCacheRule` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdatePullThroughCacheRule` | `xAmzTargetUpdatePullThroughCacheRuleSchema` | `src/models/xamz-target-update-pull-through-cache-rule.ts` |

### validatePullThroughCacheRule

- **Signature**: `validatePullThroughCacheRule(request: PullThroughCacheRuleApi.ValidatePullThroughCacheRuleRequestParams, options?: RequestOptions): ApiPromise<undefined, PullThroughCacheRuleApi.ValidatePullThroughCacheRuleError>`
- **Wire**: `POST /#ValidatePullThroughCacheRule`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEcrError` with `kind: "api"`, an instance of `PullThroughCacheRuleApi.ValidatePullThroughCacheRuleError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `PullThroughCacheRuleApi.ValidatePullThroughCacheRuleRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetValidatePullThroughCacheRule` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetValidatePullThroughCacheRule` | `xAmzTargetValidatePullThroughCacheRuleSchema` | `src/models/xamz-target-validate-pull-through-cache-rule.ts` |

