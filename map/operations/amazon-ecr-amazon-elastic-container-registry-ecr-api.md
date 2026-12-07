<!-- Generated file — do not edit; regenerated with the SDK. -->

# AmazonEcrAmazonElasticContainerRegistryEcrApi — operations

Accessor: `client.amazonEcrAmazonElasticContainerRegistryEcrApi` · Source: `src/resources/amazon-ecr-amazon-elastic-container-registry-ecr-api.ts` · 6 operations · Request and error types: namespace `AmazonEcrAmazonElasticContainerRegistryEcrApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ecr`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### batchGetImage

- **Signature**: `batchGetImage(request: AmazonEcrAmazonElasticContainerRegistryEcrApi.BatchGetImageRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonEcrAmazonElasticContainerRegistryEcrApi.BatchGetImageError>`
- **Wire**: `POST /#BatchGetImage`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEcrError` with `kind: "api"`, an instance of `AmazonEcrAmazonElasticContainerRegistryEcrApi.BatchGetImageError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonEcrAmazonElasticContainerRegistryEcrApi.BatchGetImageRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTarget` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTarget` | `xAmzTargetSchema` | `src/models/xamz-target.ts` |

### createRepository

- **Signature**: `createRepository(request: AmazonEcrAmazonElasticContainerRegistryEcrApi.CreateRepositoryRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonEcrAmazonElasticContainerRegistryEcrApi.CreateRepositoryError>`
- **Wire**: `POST /#CreateRepository`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEcrError` with `kind: "api"`, an instance of `AmazonEcrAmazonElasticContainerRegistryEcrApi.CreateRepositoryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonEcrAmazonElasticContainerRegistryEcrApi.CreateRepositoryRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetCreateRepository` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetCreateRepository` | `xAmzTargetCreateRepositorySchema` | `src/models/xamz-target-create-repository.ts` |

### deleteRepository

- **Signature**: `deleteRepository(request: AmazonEcrAmazonElasticContainerRegistryEcrApi.DeleteRepositoryRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonEcrAmazonElasticContainerRegistryEcrApi.DeleteRepositoryError>`
- **Wire**: `POST /#DeleteRepository`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEcrError` with `kind: "api"`, an instance of `AmazonEcrAmazonElasticContainerRegistryEcrApi.DeleteRepositoryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonEcrAmazonElasticContainerRegistryEcrApi.DeleteRepositoryRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteRepository` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteRepository` | `xAmzTargetDeleteRepositorySchema` | `src/models/xamz-target-delete-repository.ts` |

### describeRepositories

- **Signature**: `describeRepositories(request: AmazonEcrAmazonElasticContainerRegistryEcrApi.DescribeRepositoriesRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonEcrAmazonElasticContainerRegistryEcrApi.DescribeRepositoriesError>`
- **Wire**: `POST /#DescribeRepositories`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEcrError` with `kind: "api"`, an instance of `AmazonEcrAmazonElasticContainerRegistryEcrApi.DescribeRepositoriesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonEcrAmazonElasticContainerRegistryEcrApi.DescribeRepositoriesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeRepositories` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeRepositories` | `xAmzTargetDescribeRepositoriesSchema` | `src/models/xamz-target-describe-repositories.ts` |

### listImages

- **Signature**: `listImages(request: AmazonEcrAmazonElasticContainerRegistryEcrApi.ListImagesRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonEcrAmazonElasticContainerRegistryEcrApi.ListImagesError>`
- **Wire**: `POST /#ListImages`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEcrError` with `kind: "api"`, an instance of `AmazonEcrAmazonElasticContainerRegistryEcrApi.ListImagesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonEcrAmazonElasticContainerRegistryEcrApi.ListImagesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListImages` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListImages` | `xAmzTargetListImagesSchema` | `src/models/xamz-target-list-images.ts` |

### putImage

- **Signature**: `putImage(request: AmazonEcrAmazonElasticContainerRegistryEcrApi.PutImageRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonEcrAmazonElasticContainerRegistryEcrApi.PutImageError>`
- **Wire**: `POST /#PutImage`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEcrError` with `kind: "api"`, an instance of `AmazonEcrAmazonElasticContainerRegistryEcrApi.PutImageError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonEcrAmazonElasticContainerRegistryEcrApi.PutImageRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetPutImage` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetPutImage` | `xAmzTargetPutImageSchema` | `src/models/xamz-target-put-image.ts` |

