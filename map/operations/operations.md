<!-- Generated file — do not edit; regenerated with the SDK. -->

# Operations — operations

Accessor: `client.operations` · Source: `src/resources/operations.ts` · 35 operations · Request and error types: namespace `Operations`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ecr`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### batchCheckLayerAvailability

- **Signature**: `batchCheckLayerAvailability(request: Operations.BatchCheckLayerAvailabilityRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.BatchCheckLayerAvailabilityError>`
- **Wire**: `POST /#BatchCheckLayerAvailability`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEcrError` with `kind: "api"`, an instance of `Operations.BatchCheckLayerAvailabilityError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.BatchCheckLayerAvailabilityRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetBatchCheckLayerAvailability` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetBatchCheckLayerAvailability` | `xAmzTargetBatchCheckLayerAvailabilitySchema` | `src/models/xamz-target-batch-check-layer-availability.ts` |

### batchDeleteImage

- **Signature**: `batchDeleteImage(request: Operations.BatchDeleteImageRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.BatchDeleteImageError>`
- **Wire**: `POST /#BatchDeleteImage`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEcrError` with `kind: "api"`, an instance of `Operations.BatchDeleteImageError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.BatchDeleteImageRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetBatchDeleteImage` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetBatchDeleteImage` | `xAmzTargetBatchDeleteImageSchema` | `src/models/xamz-target-batch-delete-image.ts` |

### batchGetRepositoryScanningConfiguration

- **Signature**: `batchGetRepositoryScanningConfiguration(request: Operations.BatchGetRepositoryScanningConfigurationRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.BatchGetRepositoryScanningConfigurationError>`
- **Wire**: `POST /#BatchGetRepositoryScanningConfiguration`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEcrError` with `kind: "api"`, an instance of `Operations.BatchGetRepositoryScanningConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.BatchGetRepositoryScanningConfigurationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetBatchGetRepositoryScanningConfiguration` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetBatchGetRepositoryScanningConfiguration` | `xAmzTargetBatchGetRepositoryScanningConfigurationSchema` | `src/models/xamz-target-batch-get-repository-scanning-configuration.ts` |

### completeLayerUpload

- **Signature**: `completeLayerUpload(request: Operations.CompleteLayerUploadRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.CompleteLayerUploadError>`
- **Wire**: `POST /#CompleteLayerUpload`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEcrError` with `kind: "api"`, an instance of `Operations.CompleteLayerUploadError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.CompleteLayerUploadRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAmazonElasticContainerRegistryOperationsApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAmazonElasticContainerRegistryOperationsApi` | `xAmzTargetAmazonElasticContainerRegistryOperationsApiSchema` | `src/models/xamz-target-amazon-elastic-container-registry-operations-api.ts` |

### describeImageReplicationStatus

- **Signature**: `describeImageReplicationStatus(request: Operations.DescribeImageReplicationStatusRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.DescribeImageReplicationStatusError>`
- **Wire**: `POST /#DescribeImageReplicationStatus`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEcrError` with `kind: "api"`, an instance of `Operations.DescribeImageReplicationStatusError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DescribeImageReplicationStatusRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeImageReplicationStatus` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeImageReplicationStatus` | `xAmzTargetDescribeImageReplicationStatusSchema` | `src/models/xamz-target-describe-image-replication-status.ts` |

### describeImageScanFindings

- **Signature**: `describeImageScanFindings(request: Operations.DescribeImageScanFindingsRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.DescribeImageScanFindingsError>`
- **Wire**: `POST /#DescribeImageScanFindings`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEcrError` with `kind: "api"`, an instance of `Operations.DescribeImageScanFindingsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DescribeImageScanFindingsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeImageScanFindings` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeImageScanFindings` | `xAmzTargetDescribeImageScanFindingsSchema` | `src/models/xamz-target-describe-image-scan-findings.ts` |

### describeImageSigningStatus

- **Signature**: `describeImageSigningStatus(request: Operations.DescribeImageSigningStatusRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.DescribeImageSigningStatusError>`
- **Wire**: `POST /#DescribeImageSigningStatus`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEcrError` with `kind: "api"`, an instance of `Operations.DescribeImageSigningStatusError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DescribeImageSigningStatusRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeImageSigningStatus` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeImageSigningStatus` | `xAmzTargetDescribeImageSigningStatusSchema` | `src/models/xamz-target-describe-image-signing-status.ts` |

### describeImageTags

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `describeImageTags(request: Operations.DescribeImageTagsRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.DescribeImageTagsError>`
- **Wire**: `POST /#DescribeImageTags`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEcrError` with `kind: "api"`, an instance of `Operations.DescribeImageTagsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DescribeImageTagsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeImageTags` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeImageTags` | `xAmzTargetDescribeImageTagsSchema` | `src/models/xamz-target-describe-image-tags.ts` |

### describeImages

- **Signature**: `describeImages(request: Operations.DescribeImagesRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.DescribeImagesError>`
- **Wire**: `POST /#DescribeImages`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEcrError` with `kind: "api"`, an instance of `Operations.DescribeImagesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DescribeImagesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeImages` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeImages` | `xAmzTargetDescribeImagesSchema` | `src/models/xamz-target-describe-images.ts` |

### describeRegistries

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `describeRegistries(request: Operations.DescribeRegistriesRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.DescribeRegistriesError>`
- **Wire**: `POST /#DescribeRegistries`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEcrError` with `kind: "api"`, an instance of `Operations.DescribeRegistriesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DescribeRegistriesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeRegistries` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeRegistries` | `xAmzTargetDescribeRegistriesSchema` | `src/models/xamz-target-describe-registries.ts` |

### describeRegistry

- **Signature**: `describeRegistry(request: Operations.DescribeRegistryRequest, options?: RequestOptions): ApiPromise<undefined, Operations.DescribeRegistryError>`
- **Wire**: `POST /#DescribeRegistry`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEcrError` with `kind: "api"`, an instance of `Operations.DescribeRegistryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DescribeRegistryRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeRegistry` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeRegistry` | `xAmzTargetDescribeRegistrySchema` | `src/models/xamz-target-describe-registry.ts` |

### describeReplicationBackfillResults

- **Signature**: `describeReplicationBackfillResults(request: Operations.DescribeReplicationBackfillResultsRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.DescribeReplicationBackfillResultsError>`
- **Wire**: `POST /#DescribeReplicationBackfillResults`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEcrError` with `kind: "api"`, an instance of `Operations.DescribeReplicationBackfillResultsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DescribeReplicationBackfillResultsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeReplicationBackfillResults` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeReplicationBackfillResults` | `xAmzTargetDescribeReplicationBackfillResultsSchema` | `src/models/xamz-target-describe-replication-backfill-results.ts` |

### getAccountSetting

- **Signature**: `getAccountSetting(request: Operations.GetAccountSettingRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.GetAccountSettingError>`
- **Wire**: `POST /#GetAccountSetting`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEcrError` with `kind: "api"`, an instance of `Operations.GetAccountSettingError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetAccountSettingRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetAccountSetting` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetAccountSetting` | `xAmzTargetGetAccountSettingSchema` | `src/models/xamz-target-get-account-setting.ts` |

### getAuthorizationToken

- **Signature**: `getAuthorizationToken(request: Operations.GetAuthorizationTokenRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.GetAuthorizationTokenError>`
- **Wire**: `POST /#GetAuthorizationToken`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEcrError` with `kind: "api"`, an instance of `Operations.GetAuthorizationTokenError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetAuthorizationTokenRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetAuthorizationToken` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetAuthorizationToken` | `xAmzTargetGetAuthorizationTokenSchema` | `src/models/xamz-target-get-authorization-token.ts` |

### getDownloadUrlForLayer

- **Signature**: `getDownloadUrlForLayer(request: Operations.GetDownloadUrlForLayerRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.GetDownloadUrlForLayerError>`
- **Wire**: `POST /#GetDownloadUrlForLayer`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEcrError` with `kind: "api"`, an instance of `Operations.GetDownloadUrlForLayerError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetDownloadUrlForLayerRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetDownloadUrlForLayer` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetDownloadUrlForLayer` | `xAmzTargetGetDownloadUrlForLayerSchema` | `src/models/xamz-target-get-download-url-for-layer.ts` |

### getLifecyclePolicyPreview

- **Signature**: `getLifecyclePolicyPreview(request: Operations.GetLifecyclePolicyPreviewRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.GetLifecyclePolicyPreviewError>`
- **Wire**: `POST /#GetLifecyclePolicyPreview`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEcrError` with `kind: "api"`, an instance of `Operations.GetLifecyclePolicyPreviewError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetLifecyclePolicyPreviewRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetLifecyclePolicyPreview` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetLifecyclePolicyPreview` | `xAmzTargetGetLifecyclePolicyPreviewSchema` | `src/models/xamz-target-get-lifecycle-policy-preview.ts` |

### getRegistryCatalogData

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getRegistryCatalogData(request: Operations.GetRegistryCatalogDataRequest, options?: RequestOptions): ApiPromise<undefined, Operations.GetRegistryCatalogDataError>`
- **Wire**: `POST /#GetRegistryCatalogData`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEcrError` with `kind: "api"`, an instance of `Operations.GetRegistryCatalogDataError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetRegistryCatalogDataRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetRegistryCatalogData` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetRegistryCatalogData` | `xAmzTargetGetRegistryCatalogDataSchema` | `src/models/xamz-target-get-registry-catalog-data.ts` |

### getRegistryScanningConfiguration

- **Signature**: `getRegistryScanningConfiguration(request: Operations.GetRegistryScanningConfigurationRequest, options?: RequestOptions): ApiPromise<undefined, Operations.GetRegistryScanningConfigurationError>`
- **Wire**: `POST /#GetRegistryScanningConfiguration`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEcrError` with `kind: "api"`, an instance of `Operations.GetRegistryScanningConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetRegistryScanningConfigurationRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetRegistryScanningConfiguration` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetRegistryScanningConfiguration` | `xAmzTargetGetRegistryScanningConfigurationSchema` | `src/models/xamz-target-get-registry-scanning-configuration.ts` |

### getRepositoryCatalogData

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getRepositoryCatalogData(request: Operations.GetRepositoryCatalogDataRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.GetRepositoryCatalogDataError>`
- **Wire**: `POST /#GetRepositoryCatalogData`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEcrError` with `kind: "api"`, an instance of `Operations.GetRepositoryCatalogDataError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetRepositoryCatalogDataRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetRepositoryCatalogData` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetRepositoryCatalogData` | `xAmzTargetGetRepositoryCatalogDataSchema` | `src/models/xamz-target-get-repository-catalog-data.ts` |

### initiateLayerUpload

- **Signature**: `initiateLayerUpload(request: Operations.InitiateLayerUploadRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.InitiateLayerUploadError>`
- **Wire**: `POST /#InitiateLayerUpload`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEcrError` with `kind: "api"`, an instance of `Operations.InitiateLayerUploadError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.InitiateLayerUploadRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetInitiateLayerUpload` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetInitiateLayerUpload` | `xAmzTargetInitiateLayerUploadSchema` | `src/models/xamz-target-initiate-layer-upload.ts` |

### listImageReferrers

- **Signature**: `listImageReferrers(request: Operations.ListImageReferrersRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.ListImageReferrersError>`
- **Wire**: `POST /#ListImageReferrers`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEcrError` with `kind: "api"`, an instance of `Operations.ListImageReferrersError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListImageReferrersRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListImageReferrers` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListImageReferrers` | `xAmzTargetListImageReferrersSchema` | `src/models/xamz-target-list-image-referrers.ts` |

### listTagsForResource

- **Signature**: `listTagsForResource(request: Operations.ListTagsForResourceRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.ListTagsForResourceError>`
- **Wire**: `POST /#ListTagsForResource`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEcrError` with `kind: "api"`, an instance of `Operations.ListTagsForResourceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListTagsForResourceRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListTagsForResource` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListTagsForResource` | `xAmzTargetListTagsForResourceSchema` | `src/models/xamz-target-list-tags-for-resource.ts` |

### putAccountSetting

- **Signature**: `putAccountSetting(request: Operations.PutAccountSettingRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.PutAccountSettingError>`
- **Wire**: `POST /#PutAccountSetting`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEcrError` with `kind: "api"`, an instance of `Operations.PutAccountSettingError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.PutAccountSettingRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetPutAccountSetting` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetPutAccountSetting` | `xAmzTargetPutAccountSettingSchema` | `src/models/xamz-target-put-account-setting.ts` |

### putImageScanningConfiguration

- **Signature**: `putImageScanningConfiguration(request: Operations.PutImageScanningConfigurationRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.PutImageScanningConfigurationError>`
- **Wire**: `POST /#PutImageScanningConfiguration`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEcrError` with `kind: "api"`, an instance of `Operations.PutImageScanningConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.PutImageScanningConfigurationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetPutImageScanningConfiguration` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetPutImageScanningConfiguration` | `xAmzTargetPutImageScanningConfigurationSchema` | `src/models/xamz-target-put-image-scanning-configuration.ts` |

### putImageTagMutability

- **Signature**: `putImageTagMutability(request: Operations.PutImageTagMutabilityRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.PutImageTagMutabilityError>`
- **Wire**: `POST /#PutImageTagMutability`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEcrError` with `kind: "api"`, an instance of `Operations.PutImageTagMutabilityError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.PutImageTagMutabilityRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetPutImageTagMutability` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetPutImageTagMutability` | `xAmzTargetPutImageTagMutabilitySchema` | `src/models/xamz-target-put-image-tag-mutability.ts` |

### putRegistryCatalogData

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `putRegistryCatalogData(request: Operations.PutRegistryCatalogDataRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.PutRegistryCatalogDataError>`
- **Wire**: `POST /#PutRegistryCatalogData`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEcrError` with `kind: "api"`, an instance of `Operations.PutRegistryCatalogDataError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.PutRegistryCatalogDataRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetPutRegistryCatalogData` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetPutRegistryCatalogData` | `xAmzTargetPutRegistryCatalogDataSchema` | `src/models/xamz-target-put-registry-catalog-data.ts` |

### putRegistryScanningConfiguration

- **Signature**: `putRegistryScanningConfiguration(request: Operations.PutRegistryScanningConfigurationRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.PutRegistryScanningConfigurationError>`
- **Wire**: `POST /#PutRegistryScanningConfiguration`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEcrError` with `kind: "api"`, an instance of `Operations.PutRegistryScanningConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.PutRegistryScanningConfigurationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetPutRegistryScanningConfiguration` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetPutRegistryScanningConfiguration` | `xAmzTargetPutRegistryScanningConfigurationSchema` | `src/models/xamz-target-put-registry-scanning-configuration.ts` |

### putReplicationConfiguration

- **Signature**: `putReplicationConfiguration(request: Operations.PutReplicationConfigurationRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.PutReplicationConfigurationError>`
- **Wire**: `POST /#PutReplicationConfiguration`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEcrError` with `kind: "api"`, an instance of `Operations.PutReplicationConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.PutReplicationConfigurationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetPutReplicationConfiguration` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetPutReplicationConfiguration` | `xAmzTargetPutReplicationConfigurationSchema` | `src/models/xamz-target-put-replication-configuration.ts` |

### putRepositoryCatalogData

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `putRepositoryCatalogData(request: Operations.PutRepositoryCatalogDataRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.PutRepositoryCatalogDataError>`
- **Wire**: `POST /#PutRepositoryCatalogData`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEcrError` with `kind: "api"`, an instance of `Operations.PutRepositoryCatalogDataError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.PutRepositoryCatalogDataRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetPutRepositoryCatalogData` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetPutRepositoryCatalogData` | `xAmzTargetPutRepositoryCatalogDataSchema` | `src/models/xamz-target-put-repository-catalog-data.ts` |

### startImageScan

- **Signature**: `startImageScan(request: Operations.StartImageScanRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.StartImageScanError>`
- **Wire**: `POST /#StartImageScan`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEcrError` with `kind: "api"`, an instance of `Operations.StartImageScanError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.StartImageScanRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetStartImageScan` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetStartImageScan` | `xAmzTargetStartImageScanSchema` | `src/models/xamz-target-start-image-scan.ts` |

### startLifecyclePolicyPreview

- **Signature**: `startLifecyclePolicyPreview(request: Operations.StartLifecyclePolicyPreviewRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.StartLifecyclePolicyPreviewError>`
- **Wire**: `POST /#StartLifecyclePolicyPreview`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEcrError` with `kind: "api"`, an instance of `Operations.StartLifecyclePolicyPreviewError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.StartLifecyclePolicyPreviewRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetStartLifecyclePolicyPreview` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetStartLifecyclePolicyPreview` | `xAmzTargetStartLifecyclePolicyPreviewSchema` | `src/models/xamz-target-start-lifecycle-policy-preview.ts` |

### tagResource

- **Signature**: `tagResource(request: Operations.TagResourceRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.TagResourceError>`
- **Wire**: `POST /#TagResource`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEcrError` with `kind: "api"`, an instance of `Operations.TagResourceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.TagResourceRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetTagResource` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetTagResource` | `xAmzTargetTagResourceSchema` | `src/models/xamz-target-tag-resource.ts` |

### untagResource

- **Signature**: `untagResource(request: Operations.UntagResourceRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.UntagResourceError>`
- **Wire**: `POST /#UntagResource`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEcrError` with `kind: "api"`, an instance of `Operations.UntagResourceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.UntagResourceRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUntagResource` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUntagResource` | `xAmzTargetUntagResourceSchema` | `src/models/xamz-target-untag-resource.ts` |

### updateImageStorageClass

- **Signature**: `updateImageStorageClass(request: Operations.UpdateImageStorageClassRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.UpdateImageStorageClassError>`
- **Wire**: `POST /#UpdateImageStorageClass`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEcrError` with `kind: "api"`, an instance of `Operations.UpdateImageStorageClassError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.UpdateImageStorageClassRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateImageStorageClass` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateImageStorageClass` | `xAmzTargetUpdateImageStorageClassSchema` | `src/models/xamz-target-update-image-storage-class.ts` |

### uploadLayerPart

- **Signature**: `uploadLayerPart(request: Operations.UploadLayerPartRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.UploadLayerPartError>`
- **Wire**: `POST /#UploadLayerPart`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEcrError` with `kind: "api"`, an instance of `Operations.UploadLayerPartError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.UploadLayerPartRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUploadLayerPart` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUploadLayerPart` | `xAmzTargetUploadLayerPartSchema` | `src/models/xamz-target-upload-layer-part.ts` |

