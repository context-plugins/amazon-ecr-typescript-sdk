<!-- Generated file — do not edit; regenerated with the SDK. -->

# RepositoryCreationTemplateApi — operations

Accessor: `client.repositoryCreationTemplateApi` · Source: `src/resources/repository-creation-template-api.ts` · 4 operations · Request and error types: namespace `RepositoryCreationTemplateApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ecr`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createRepositoryCreationTemplate

- **Signature**: `createRepositoryCreationTemplate(request: RepositoryCreationTemplateApi.CreateRepositoryCreationTemplateRequestParams, options?: RequestOptions): ApiPromise<undefined, RepositoryCreationTemplateApi.CreateRepositoryCreationTemplateError>`
- **Wire**: `POST /#CreateRepositoryCreationTemplate`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEcrError` with `kind: "api"`, an instance of `RepositoryCreationTemplateApi.CreateRepositoryCreationTemplateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RepositoryCreationTemplateApi.CreateRepositoryCreationTemplateRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAmazonElasticContainerRegistryRepositoryCreationTemplateApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAmazonElasticContainerRegistryRepositoryCreationTemplateApi` | `xAmzTargetAmazonElasticContainerRegistryRepositoryCreationTemplateApiSchema` | `src/models/xamz-target-amazon-elastic-container-registry-repository-creation-template-api.ts` |

### deleteRepositoryCreationTemplate

- **Signature**: `deleteRepositoryCreationTemplate(request: RepositoryCreationTemplateApi.DeleteRepositoryCreationTemplateRequestParams, options?: RequestOptions): ApiPromise<undefined, RepositoryCreationTemplateApi.DeleteRepositoryCreationTemplateError>`
- **Wire**: `POST /#DeleteRepositoryCreationTemplate`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEcrError` with `kind: "api"`, an instance of `RepositoryCreationTemplateApi.DeleteRepositoryCreationTemplateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RepositoryCreationTemplateApi.DeleteRepositoryCreationTemplateRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteRepositoryCreationTemplate` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteRepositoryCreationTemplate` | `xAmzTargetDeleteRepositoryCreationTemplateSchema` | `src/models/xamz-target-delete-repository-creation-template.ts` |

### describeRepositoryCreationTemplates

- **Signature**: `describeRepositoryCreationTemplates(request: RepositoryCreationTemplateApi.DescribeRepositoryCreationTemplatesRequestParams, options?: RequestOptions): ApiPromise<undefined, RepositoryCreationTemplateApi.DescribeRepositoryCreationTemplatesError>`
- **Wire**: `POST /#DescribeRepositoryCreationTemplates`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEcrError` with `kind: "api"`, an instance of `RepositoryCreationTemplateApi.DescribeRepositoryCreationTemplatesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RepositoryCreationTemplateApi.DescribeRepositoryCreationTemplatesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeRepositoryCreationTemplates` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeRepositoryCreationTemplates` | `xAmzTargetDescribeRepositoryCreationTemplatesSchema` | `src/models/xamz-target-describe-repository-creation-templates.ts` |

### updateRepositoryCreationTemplate

- **Signature**: `updateRepositoryCreationTemplate(request: RepositoryCreationTemplateApi.UpdateRepositoryCreationTemplateRequestParams, options?: RequestOptions): ApiPromise<undefined, RepositoryCreationTemplateApi.UpdateRepositoryCreationTemplateError>`
- **Wire**: `POST /#UpdateRepositoryCreationTemplate`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEcrError` with `kind: "api"`, an instance of `RepositoryCreationTemplateApi.UpdateRepositoryCreationTemplateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RepositoryCreationTemplateApi.UpdateRepositoryCreationTemplateRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateRepositoryCreationTemplate` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateRepositoryCreationTemplate` | `xAmzTargetUpdateRepositoryCreationTemplateSchema` | `src/models/xamz-target-update-repository-creation-template.ts` |

