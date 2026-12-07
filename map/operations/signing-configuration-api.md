<!-- Generated file — do not edit; regenerated with the SDK. -->

# SigningConfigurationApi — operations

Accessor: `client.signingConfigurationApi` · Source: `src/resources/signing-configuration-api.ts` · 3 operations · Request and error types: namespace `SigningConfigurationApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ecr`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deleteSigningConfiguration

- **Signature**: `deleteSigningConfiguration(request: SigningConfigurationApi.DeleteSigningConfigurationRequest, options?: RequestOptions): ApiPromise<undefined, SigningConfigurationApi.DeleteSigningConfigurationError>`
- **Wire**: `POST /#DeleteSigningConfiguration`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEcrError` with `kind: "api"`, an instance of `SigningConfigurationApi.DeleteSigningConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SigningConfigurationApi.DeleteSigningConfigurationRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAmazonElasticContainerRegistrySigningConfigurationApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAmazonElasticContainerRegistrySigningConfigurationApi` | `xAmzTargetAmazonElasticContainerRegistrySigningConfigurationApiSchema` | `src/models/xamz-target-amazon-elastic-container-registry-signing-configuration-api.ts` |

### getSigningConfiguration

- **Signature**: `getSigningConfiguration(request: SigningConfigurationApi.GetSigningConfigurationRequest, options?: RequestOptions): ApiPromise<undefined, SigningConfigurationApi.GetSigningConfigurationError>`
- **Wire**: `POST /#GetSigningConfiguration`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEcrError` with `kind: "api"`, an instance of `SigningConfigurationApi.GetSigningConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SigningConfigurationApi.GetSigningConfigurationRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetSigningConfiguration` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetSigningConfiguration` | `xAmzTargetGetSigningConfigurationSchema` | `src/models/xamz-target-get-signing-configuration.ts` |

### putSigningConfiguration

- **Signature**: `putSigningConfiguration(request: SigningConfigurationApi.PutSigningConfigurationRequestParams, options?: RequestOptions): ApiPromise<undefined, SigningConfigurationApi.PutSigningConfigurationError>`
- **Wire**: `POST /#PutSigningConfiguration`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEcrError` with `kind: "api"`, an instance of `SigningConfigurationApi.PutSigningConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SigningConfigurationApi.PutSigningConfigurationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetPutSigningConfiguration` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetPutSigningConfiguration` | `xAmzTargetPutSigningConfigurationSchema` | `src/models/xamz-target-put-signing-configuration.ts` |

